const params = new URLSearchParams(window.location.search);
const artworkId = params.get('artwork');
const card = document.getElementById('confirm-card');

const confirmPurchase = async () => {
  if (!artworkId) {
    card.textContent = 'Missing artwork details.';
    return;
  }

  const response = await fetch('/api/confirm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ artworkId })
  });

  if (!response.ok) {
    card.textContent = 'We could not confirm the purchase.';
    return;
  }

  const result = await response.json();
  card.innerHTML = `Download ready: <a href="${result.download_url}" class="button">Download ${result.title}</a>`;
};

confirmPurchase();
