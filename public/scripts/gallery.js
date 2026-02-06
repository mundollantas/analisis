const gallery = document.getElementById('gallery');

const renderCard = (artwork) => {
  const card = document.createElement('a');
  card.href = `/artwork.html?id=${artwork.id}`;
  card.className = 'card';
  card.innerHTML = `
    <img src="${artwork.image_url}" alt="${artwork.title}" loading="lazy" />
    <h3>${artwork.title}</h3>
    <p>${artwork.style} · $${artwork.price}</p>
  `;
  return card;
};

const loadGallery = async () => {
  const response = await fetch('/api/artworks');
  const items = await response.json();
  gallery.innerHTML = '';
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'notice';
    empty.textContent = 'No portraits yet. The wall is waiting.';
    gallery.appendChild(empty);
    return;
  }
  items.forEach((artwork) => gallery.appendChild(renderCard(artwork)));
};

loadGallery();
