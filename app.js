const songsContainer = document.getElementById('songs');
const searchInput = document.getElementById('search');

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalLyrics = document.getElementById('modalLyrics');
const closeModal = document.getElementById('closeModal');

const fontPlus = document.getElementById('fontPlus');
const fontMinus = document.getElementById('fontMinus');

let fontSize = 18;
let songs = [];

fetch('musicas.json')
  .then(r => r.json())
  .then(data => {
    songs = data;
    renderSongs(data);
  });

function renderSongs(list) {
  songsContainer.innerHTML = '';

  list.forEach(song => {
    const card = document.createElement('div');

    card.className = 'song-card';

    card.style.background = getColor(song.tom);

    card.innerHTML = `
      <div class="song-title">${song.titulo}</div>
      <div class="song-artist">${song.artista}</div>
    `;

    card.onclick = () => openSong(song);

    songsContainer.appendChild(card);
  });
}

function openSong(song) {
  modal.classList.remove('hidden');

  modalTitle.textContent = song.titulo;
  modalLyrics.textContent = song.letra;
}

closeModal.onclick = () => {
  modal.classList.add('hidden');
};

searchInput.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();

  const filtered = songs.filter(song => {
    return (
      song.titulo.toLowerCase().includes(q) ||
      song.artista.toLowerCase().includes(q) ||
      song.letra.toLowerCase().includes(q)
    );
  });

  renderSongs(filtered);
});

fontPlus.onclick = () => {
  fontSize += 2;
  modalLyrics.style.fontSize = fontSize + 'px';
};

fontMinus.onclick = () => {
  fontSize -= 2;
  modalLyrics.style.fontSize = fontSize + 'px';
};

function getColor(key) {
  const map = {
    C: '#2e7d32',
    D: '#ef6c00',
    E: '#6a1b9a',
    F: '#1565c0',
    G: '#f9a825',
    A: '#c62828',
    B: '#2e7d32',
    Am: '#00695c',
    Dm: '#283593',
    Gm: '#6d4c41',
    Bm: '#ef6c00'
  };

  return map[key] || '#424242';
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
