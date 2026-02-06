const form = document.getElementById('upload-form');
const statusBox = document.getElementById('upload-status');

const setStatus = (message) => {
  statusBox.textContent = message;
  statusBox.hidden = false;
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const fileInput = document.getElementById('image-input');
  const styleSelect = document.getElementById('style-select');
  if (!fileInput.files.length) {
    setStatus('Please select a photo.');
    return;
  }

  setStatus('Transforming your portrait...');
  const data = new FormData();
  data.append('image', fileInput.files[0]);
  data.append('style', styleSelect.value);

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: data
  });

  if (!response.ok) {
    const error = await response.json();
    setStatus(error.error || 'Upload failed.');
    return;
  }

  const artwork = await response.json();
  window.location.href = `/artwork.html?id=${artwork.id}`;
});
