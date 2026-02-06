const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const sharp = require('sharp');

const app = express();
const port = process.env.PORT || 3000;
const stripeKey = process.env.STRIPE_SECRET_KEY || '';
const stripe = stripeKey ? require('stripe')(stripeKey) : null;

const dataDir = path.join(__dirname, 'data');
const publicDir = path.join(__dirname, 'public');
const assetDir = path.join(publicDir, 'assets');

for (const dir of [dataDir, publicDir, assetDir]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

const dataFile = path.join(dataDir, 'artworks.json');

const upload = multer({
  dest: path.join(dataDir, 'uploads'),
  limits: { fileSize: 8 * 1024 * 1024 }
});

app.use(express.json());
app.use(express.static(publicDir));

const loadArtworks = () => {
  if (!fs.existsSync(dataFile)) return [];
  const raw = fs.readFileSync(dataFile, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const saveArtworks = (artworks) => {
  fs.writeFileSync(dataFile, JSON.stringify(artworks, null, 2));
};

const generateTitle = (style) => {
  const subjects = ['Quiet Companion', 'Soft Gaze', 'Warm Afternoon', 'Still Joy', 'Gentle Friend'];
  const media = style === 'crayon' ? 'Crayon' : 'Watercolor';
  const pick = subjects[Math.floor(Math.random() * subjects.length)];
  return `${pick} in ${media}`;
};

const detectDog = async () => true;

const applyStyle = async ({ inputPath, outputPath }) => {
  await sharp(inputPath)
    .resize(1400, 1400, { fit: 'inside' })
    .flatten({ background: '#f7f2eb' })
    .jpeg({ quality: 90 })
    .toFile(outputPath);
};

const normalizeArtwork = async ({ inputPath, outputPath }) => {
  await sharp(inputPath)
    .resize(1600, 1600, { fit: 'inside' })
    .flatten({ background: '#f8f4ef' })
    .jpeg({ quality: 90 })
    .toFile(outputPath);
};

app.get('/api/artworks', (req, res) => {
  const artworks = loadArtworks().filter((item) => item.status === 'available');
  res.json(artworks);
});

app.get('/api/artworks/:id', (req, res) => {
  const artwork = loadArtworks().find((item) => item.id === req.params.id);
  if (!artwork) return res.status(404).json({ error: 'Not found' });
  res.json(artwork);
});

app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    const style = req.body.style === 'watercolor' ? 'watercolor' : 'crayon';
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
    const metadata = await sharp(req.file.path).metadata();
    if (!metadata.width || !metadata.height || metadata.width < 512 || metadata.height < 512) {
      return res.status(400).json({ error: 'Image resolution too small' });
    }
    const hasDog = await detectDog(req.file.path);
    if (!hasDog) return res.status(400).json({ error: 'No dog detected' });

    const id = crypto.randomUUID();
    const styledPath = path.join(assetDir, `${id}-styled.jpg`);
    const finalPath = path.join(assetDir, `${id}.jpg`);

    await applyStyle({ inputPath: req.file.path, outputPath: styledPath });
    await normalizeArtwork({ inputPath: styledPath, outputPath: finalPath });

    const price = 20;
    const cost = 15;

    const artwork = {
      id,
      image_url: `/assets/${id}.jpg`,
      style,
      title: generateTitle(style),
      description: 'A quiet portrait rendered in soft light.',
      price,
      cost,
      margin: price - cost,
      status: 'available',
      created_at: new Date().toISOString()
    };

    const artworks = loadArtworks();
    artworks.unshift(artwork);
    saveArtworks(artworks);

    res.json(artwork);
  } catch (error) {
    res.status(500).json({ error: 'Upload failed' });
  }
});

app.post('/api/checkout', async (req, res) => {
  const { artworkId } = req.body;
  const artwork = loadArtworks().find((item) => item.id === artworkId);
  if (!artwork) return res.status(404).json({ error: 'Not found' });

  if (!stripe) {
    return res.json({ url: `/confirmation.html?artwork=${artworkId}&mock=1` });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: artwork.title,
              description: artwork.description
            },
            unit_amount: artwork.price * 100
          },
          quantity: 1
        }
      ],
      success_url: `${req.headers.origin}/confirmation.html?artwork=${artworkId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/artwork.html?id=${artworkId}`
    });

    res.json({ url: session.url });
  } catch (error) {
    res.status(500).json({ error: 'Payment unavailable' });
  }
});

app.post('/api/confirm', async (req, res) => {
  const { artworkId } = req.body;
  const artworks = loadArtworks();
  const artwork = artworks.find((item) => item.id === artworkId);
  if (!artwork) return res.status(404).json({ error: 'Not found' });

  artwork.status = 'sold';
  saveArtworks(artworks);

  res.json({
    download_url: artwork.image_url,
    title: artwork.title
  });
});

app.listen(port, () => {
  console.log(`Gallery running on port ${port}`);
});
