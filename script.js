const defaultConfig = {
  app_title: "🎵 Retro Cassette Player ✦",
  cassette_label: "My Mix Tape ♡",
  playlist_title: "Now Playing"
};

// Built-in demo playlist organized by mood (using free music from Bensound)
const allSongs = {
  goodVibes: [
    { id: 1, title: "Summer Ukulele", duration: "3:45", url: "https://www.bensound.com/bensound-music/bensound-ukulele.mp3", category: "Good Vibes" },
    { id: 2, title: "Happy Rock", duration: "3:15", url: "https://www.bensound.com/bensound-music/bensound-happyrock.mp3", category: "Good Vibes" },
    { id: 3, title: "Creative Minds", duration: "4:12", url: "https://www.bensound.com/bensound-music/bensound-creativeminds.mp3", category: "Good Vibes" },
    { id: 4, title: "Acoustic Breeze", duration: "2:37", url: "https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3", category: "Good Vibes" }
  ],
  sunny: [
    { id: 5, title: "Sunny Day", duration: "3:28", url: "https://www.bensound.com/bensound-music/bensound-sunny.mp3", category: "Sunny" },
    { id: 6, title: "Summer Feeling", duration: "3:44", url: "https://www.bensound.com/bensound-music/bensound-summer.mp3", category: "Sunny" },
    { id: 7, title: "Jazzy Frenchy", duration: "2:38", url: "https://www.bensound.com/bensound-music/bensound-jazzyfrenchy.mp3", category: "Sunny" }
  ],
  dance: [
    { id: 8, title: "Energy Boost", duration: "4:50", url: "https://www.bensound.com/bensound-music/bensound-energy.mp3", category: "Dance" },
    { id: 9, title: "Dance Funky", duration: "2:40", url: "https://www.bensound.com/bensound-music/bensound-funkyelement.mp3", category: "Dance" },
    { id: 10, title: "Pop Dance", duration: "2:27", url: "https://www.bensound.com/bensound-music/bensound-popdance.mp3", category: "Dance" }
  ],
  rock: [
    { id: 11, title: "Going Higher", duration: "4:04", url: "https://www.bensound.com/bensound-music/bensound-goinghigher.mp3", category: "Rock" },
    { id: 12, title: "Rumble", duration: "2:21", url: "https://www.bensound.com/bensound-music/bensound-rumble.mp3", category: "Rock" },
    { id: 13, title: "The Lounge", duration: "4:20", url: "https://www.bensound.com/bensound-music/bensound-thelounge.mp3", category: "Rock" }
  ],
  love: [
    { id: 14, title: "Romantic Sunset", duration: "3:30", url: "https://www.bensound.com/bensound-music/bensound-romantic.mp3", category: "Love" },
    { id: 15, title: "Sweet Dreams", duration: "4:20", url: "https://www.bensound.com/bensound-music/bensound-slowmotion.mp3", category: "Love" },
    { id: 16, title: "Tenderness", duration: "2:03", url: "https://www.bensound.com/bensound-music/bensound-tenderness.mp3", category: "Love" }
  ]
};

const demoPlaylist = [...allSongs.goodVibes];

let currentPlaylist = [...demoPlaylist];
let currentSongIndex = 0;
let isPlaying = false;
let isMuted = false;
let likedSongs = [];
let currentCategory = 'goodVibes';

const elements = {
  darkModeToggle: document.getElementById('darkModeToggle'),
  appTitle: document.getElementById('appTitle'),
  cassette: document.getElementById('cassette'),
  cassetteLabel: document.getElementById('cassetteLabel'),
  reelLeft: document.getElementById('reelLeft'),
  reelRight: document.getElementById('reelRight'),
  ledPlay: document.getElementById('ledPlay'),
  ledPause: document.getElementById('ledPause'),
  ledStop: document.getElementById('ledStop'),
  playBtn: document.getElementById('playBtn'),
  stopBtn: document.getElementById('stopBtn'),
  rewindBtn: document.getElementById('rewindBtn'),
  forwardBtn: document.getElementById('forwardBtn'),
  muteBtn: document.getElementById('muteBtn'),
  seekBar: document.getElementById('seekBar'),
  seekProgress: document.getElementById('seekProgress'),
  currentTime: document.getElementById('currentTime'),
  totalTime: document.getElementById('totalTime'),
  volumeSlider: document.getElementById('volumeSlider'),
  volumeLevel: document.getElementById('volumeLevel'),
  playlist: document.getElementById('playlist'),
  playlistTitle: document.getElementById('playlistTitle'),
  categorySelect: document.getElementById('categorySelect'),
  labelInput: document.getElementById('labelInput'),
  audioUpload: document.getElementById('audioUpload'),
  audioPlayer: document.getElementById('audioPlayer')
};

// Load saved preferences
function loadPreferences() {
  const darkMode = localStorage.getItem('darkMode') === 'true';
  if (darkMode) {
    document.body.classList.add('dark-mode');
    elements.darkModeToggle.textContent = '☀️';
  }

  const savedColor = localStorage.getItem('cassetteColor');
  if (savedColor) {
    elements.cassette.style.background = savedColor;
  }

  const savedLabel = localStorage.getItem('cassetteLabel');
  if (savedLabel) {
    elements.cassetteLabel.textContent = savedLabel;
    elements.labelInput.value = savedLabel;
  }

  const savedVolume = localStorage.getItem('volume');
  if (savedVolume) {
    elements.audioPlayer.volume = parseFloat(savedVolume);
    elements.volumeLevel.style.width = (savedVolume * 100) + '%';
  } else {
    elements.audioPlayer.volume = 0.7;
  }

  const savedLiked = localStorage.getItem('likedSongs');
  if (savedLiked) {
    likedSongs = JSON.parse(savedLiked);
  }
}

// Dark mode toggle
elements.darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  elements.darkModeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('darkMode', isDark);
});

// Cassette color customization
document.querySelectorAll('.color-option').forEach(option => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
    option.classList.add('active');
    const color = option.dataset.color;
    elements.cassette.style.background = color;
    localStorage.setItem('cassetteColor', color);
  });
});

// Label customization
elements.labelInput.addEventListener('input', (e) => {
  const label = e.target.value || defaultConfig.cassette_label;
  elements.cassetteLabel.textContent = label;
  localStorage.setItem('cassetteLabel', label);
});

// Category change
elements.categorySelect.addEventListener('change', (e) => {
  const category = e.target.value;
  currentCategory = category;
  
  if (category === 'liked') {
    currentPlaylist = [...likedSongs];
  } else {
    currentPlaylist = [...allSongs[category]];
  }
  
  currentSongIndex = 0;
  if (currentPlaylist.length > 0) {
    loadSong(currentPlaylist[0]);
  } else {
    elements.cassetteLabel.textContent = 'No liked songs yet';
  }
  renderPlaylist();
});

// Toggle like
function toggleLike(song, event) {
  event.stopPropagation();
  const index = likedSongs.findIndex(s => s.id === song.id);
  if (index > -1) {
    likedSongs.splice(index, 1);
  } else {
    likedSongs.push(song);
  }
  localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
  renderPlaylist();
}

// Check if song is liked
function isLiked(song) {
  return likedSongs.some(s => s.id === song.id);
}

// Render playlist
function renderPlaylist() {
  elements.playlist.innerHTML = '';
  
  if (currentPlaylist.length === 0) {
    elements.playlist.innerHTML = '<div style="text-align: center; padding: 20px; opacity: 0.6;">No songs in this category yet. Like some songs to add them here! ❤️</div>';
    return;
  }
  
  currentPlaylist.forEach((song, index) => {
    const songItem = document.createElement('div');
    songItem.className = `song-item ${index === currentSongIndex ? 'active' : ''}`;
    const liked = isLiked(song);
    songItem.innerHTML = `
      <div class="song-icon">📼</div>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <div class="song-duration">${song.duration} • ${song.category || 'Custom'}</div>
      </div>
      <button class="like-btn ${liked ? 'liked' : ''}" data-song-id="${song.id}">❤️</button>
    `;
    
    songItem.addEventListener('click', (e) => {
      if (!e.target.classList.contains('like-btn')) {
        currentSongIndex = index;
        loadSong(song);
        renderPlaylist();
      }
    });

    const likeBtn = songItem.querySelector('.like-btn');
    likeBtn.addEventListener('click', (e) => toggleLike(song, e));
    
    elements.playlist.appendChild(songItem);
  });
}

// Load song
function loadSong(song) {
  if (song.url) {
    elements.audioPlayer.src = song.url;
    elements.cassetteLabel.textContent = song.title;
  }
}

// Play/Pause
elements.playBtn.addEventListener('click', () => {
  if (isPlaying) {
    elements.audioPlayer.pause();
    isPlaying = false;
    elements.playBtn.textContent = '▶️';
    elements.reelLeft.classList.remove('spinning');
    elements.reelRight.classList.remove('spinning');
    elements.ledPlay.classList.remove('active');
    elements.ledPause.classList.add('active');
    elements.ledStop.classList.remove('active');
  } else {
    // Load first song if none is loaded
    if (!elements.audioPlayer.src) {
      loadSong(currentPlaylist[currentSongIndex]);
    }
    elements.audioPlayer.play().then(() => {
      isPlaying = true;
      elements.playBtn.textContent = '⏸️';
      elements.reelLeft.classList.add('spinning');
      elements.reelRight.classList.add('spinning');
      elements.ledPlay.classList.add('active');
      elements.ledPause.classList.remove('active');
      elements.ledStop.classList.remove('active');
    }).catch(() => {
      showMessage('⚠️ Could not play audio. Try uploading your own MP3!');
    });
  }
});

// Stop
elements.stopBtn.addEventListener('click', () => {
  elements.audioPlayer.pause();
  elements.audioPlayer.currentTime = 0;
  isPlaying = false;
  elements.playBtn.textContent = '▶️';
  elements.reelLeft.classList.remove('spinning');
  elements.reelRight.classList.remove('spinning');
  elements.ledPlay.classList.remove('active');
  elements.ledPause.classList.remove('active');
  elements.ledStop.classList.add('active');
  elements.seekProgress.style.width = '0%';
  elements.currentTime.textContent = '0:00';
});

// Forward
elements.forwardBtn.addEventListener('click', () => {
  currentSongIndex = (currentSongIndex + 1) % currentPlaylist.length;
  loadSong(currentPlaylist[currentSongIndex]);
  renderPlaylist();
  // Always play the next song
  elements.audioPlayer.play().then(() => {
    isPlaying = true;
    elements.playBtn.textContent = '⏸️';
    elements.reelLeft.classList.add('spinning');
    elements.reelRight.classList.add('spinning');
    elements.ledPlay.classList.add('active');
    elements.ledPause.classList.remove('active');
    elements.ledStop.classList.remove('active');
  }).catch(() => {
    showMessage('⚠️ Could not play this track');
  });
});

// Rewind
elements.rewindBtn.addEventListener('click', () => {
  if (elements.audioPlayer.currentTime > 3) {
    elements.audioPlayer.currentTime = 0;
  } else {
    currentSongIndex = (currentSongIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    loadSong(currentPlaylist[currentSongIndex]);
    renderPlaylist();
    // Always play the previous song
    elements.audioPlayer.play().then(() => {
      isPlaying = true;
      elements.playBtn.textContent = '⏸️';
      elements.reelLeft.classList.add('spinning');
      elements.reelRight.classList.add('spinning');
      elements.ledPlay.classList.add('active');
      elements.ledPause.classList.remove('active');
      elements.ledStop.classList.remove('active');
    }).catch(() => {
      showMessage('⚠️ Could not play this track');
    });
  }
});

// Mute
elements.muteBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  elements.audioPlayer.muted = isMuted;
  elements.muteBtn.textContent = isMuted ? '🔇' : '🔊';
});

// Seek bar
elements.seekBar.addEventListener('click', (e) => {
  const rect = elements.seekBar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  elements.audioPlayer.currentTime = percent * elements.audioPlayer.duration;
});

// Volume slider
elements.volumeSlider.addEventListener('click', (e) => {
  const rect = elements.volumeSlider.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  elements.audioPlayer.volume = Math.max(0, Math.min(1, percent));
  elements.volumeLevel.style.width = (percent * 100) + '%';
  localStorage.setItem('volume', elements.audioPlayer.volume);
});

// Audio events
elements.audioPlayer.addEventListener('timeupdate', () => {
  if (elements.audioPlayer.duration) {
    const percent = (elements.audioPlayer.currentTime / elements.audioPlayer.duration) * 100;
    elements.seekProgress.style.width = percent + '%';
    elements.currentTime.textContent = formatTime(elements.audioPlayer.currentTime);
    elements.totalTime.textContent = formatTime(elements.audioPlayer.duration);
  }
});

elements.audioPlayer.addEventListener('ended', () => {
  if (currentPlaylist.length > 0) {
    currentSongIndex = (currentSongIndex + 1) % currentPlaylist.length;
    loadSong(currentPlaylist[currentSongIndex]);
    renderPlaylist();
    elements.audioPlayer.play();
  }
});

elements.audioPlayer.addEventListener('pause', () => {
  elements.reelLeft.classList.remove('spinning');
  elements.reelRight.classList.remove('spinning');
});

elements.audioPlayer.addEventListener('play', () => {
  elements.reelLeft.classList.add('spinning');
  elements.reelRight.classList.add('spinning');
});

// File upload
elements.audioUpload.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);
  files.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audio.addEventListener('loadedmetadata', () => {
      const song = {
        id: Date.now() + index,
        title: file.name.replace('.mp3', ''),
        duration: formatTime(audio.duration),
        url: url
      };
      currentPlaylist.push(song);
      renderPlaylist();
      
      if (currentPlaylist.length === files.length) {
        showMessage(`✅ ${files.length} song(s) uploaded successfully!`);
      }
    });
  });
});

// Format time
function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Show message
function showMessage(text) {
  const existingMsg = document.querySelector('.message');
  if (existingMsg) existingMsg.remove();

  const msg = document.createElement('div');
  msg.className = 'message';
  msg.textContent = text;
  msg.style.cssText = `
    position: fixed;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--surface);
    border: 3px solid var(--border-color);
    border-radius: 15px;
    padding: 15px 30px;
    box-shadow: 0 5px 20px var(--shadow);
    z-index: 2000;
    text-align: center;
    animation: fadeIn 0.3s ease;
  `;
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);
}

// Element SDK integration
async function onConfigChange(newConfig) {
  elements.appTitle.textContent = newConfig.app_title || defaultConfig.app_title;
  elements.playlistTitle.textContent = newConfig.playlist_title || defaultConfig.playlist_title;
  
  const label = newConfig.cassette_label || defaultConfig.cassette_label;
  if (!elements.labelInput.value || elements.labelInput.value === defaultConfig.cassette_label) {
    elements.cassetteLabel.textContent = label;
    elements.labelInput.placeholder = label;
  }
}

if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: () => ({
      recolorables: [],
      borderables: [],
      fontEditable: undefined,
      fontSizeable: undefined
    }),
    mapToEditPanelValues: (config) => new Map([
      ["app_title", config.app_title || defaultConfig.app_title],
      ["cassette_label", config.cassette_label || defaultConfig.cassette_label],
      ["playlist_title", config.playlist_title || defaultConfig.playlist_title]
    ])
  });
}

// Initialize
loadPreferences();
renderPlaylist();
loadSong(currentPlaylist[0]);