const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const image = document.getElementById('artwork-image');
const title = document.getElementById('artwork-title');
const description = document.getElementById('artwork-description');
const style = document.getElementById('artwork-style');
const price = document.getElementById('artwork-price');
const buyButton = document.getElementById('buy-button');

const loadArtwork = async () => {
  const response = await fetch(`/api/artworks/${id}`);
  if (!response.ok) {
    title.textContent = 'Artwork not found';
    buyButton.disabled = true;
    return;
  }
  const artwork = await response.json();
  image.src = artwork.image_url;
  title.textContent = artwork.title;
  description.textContent = artwork.description;
  style.textContent = `Style: ${artwork.style}`;
  price.textContent = `Price: $${artwork.price}`;
};

const checkout = async () => {
  buyButton.disabled = true;
  const response = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ artworkId: id })
  });
  const result = await response.json();
  if (result.url) {
    window.location.href = result.url;
  } else {
    buyButton.disabled = false;
  }
};

buyButton.addEventListener('click', checkout);
loadArtwork();
