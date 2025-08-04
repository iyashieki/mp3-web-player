// Safari-compatible version of app.js

const image = document.getElementById('cover'),
    title = document.getElementById('music-title'),
    artist = document.getElementById('music-artist'),
    currentTimeEl = document.getElementById('current-time'),
    durationEl = document.getElementById('duration'),
    progress = document.getElementById('progress'),
    playerProgress = document.getElementById('player-progress'),
    prevBtn = document.getElementById('prev'),
    nextBtn = document.getElementById('next'),
    playBtn = document.getElementById('play'),
    background = document.getElementById('bg-img');

let music = new Audio();

const songs = [
    {
        path: 'assets/Abstract Anxiety.mp3',
        displayName: 'Abstract Anxiety',
        cover: 'assets/img-2.jpeg',
        artist: 'Kevin Macleod'
    },
    {
        path: 'assets/Forest Night.mp3',
        displayName: 'Forest Night',
        cover: 'assets/img-4.jpeg',
        artist: 'Phase Shift'
    },
    {
        path: 'assets/Witch Waltz.mp3',
        displayName: 'Witch Waltz',
        cover: 'assets/img-5.jpeg',
        artist: 'Kevin Macleed'
    },
    {
        path: 'assets/Brewing Potions.mp3',
        displayName: 'Brewing Potions',
        cover: 'assets/img-6.jpeg',
        artist: 'Rafael Krux'
    }
];

let musicIndex = 0;
let isPlaying = false;

function togglePlay() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    isPlaying = true;
    playBtn.classList.replace('fa-play', 'fa-pause');
    playBtn.setAttribute('title', 'Pause');
    music.play().catch((err) => {
        console.warn('Playback failed:', err.message);
    });
}

function pauseMusic() {
    isPlaying = false;
    playBtn.classList.replace('fa-pause', 'fa-play');
    playBtn.setAttribute('title', 'Play');
    music.pause();
}

function loadMusic(song) {
    // SAFARI FIX: recreate audio object every time
    music.pause();
    music = new Audio(song.path);
    music.preload = 'auto';

    title.textContent = song.displayName;
    artist.textContent = song.artist;
    image.src = song.cover;

    music.addEventListener('timeupdate', updateProgressBar);
    music.addEventListener('ended', () => changeMusic(1));
}

function changeMusic(direction) {
    musicIndex = (musicIndex + direction + songs.length) % songs.length;
    loadMusic(songs[musicIndex]);
    playMusic();
}

function updateProgressBar() {
    if (!music.duration) return;
    const { duration, currentTime } = music;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    const formatTime = (time) => String(Math.floor(time)).padStart(2, '0');
    durationEl.textContent = `${formatTime(duration / 60)}:${formatTime(duration % 60)}`;
    currentTimeEl.textContent = `${formatTime(currentTime / 60)}:${formatTime(currentTime % 60)}`;
}

function setProgressBar(e) {
    const width = playerProgress.clientWidth;
    const clickX = e.offsetX;
    if (music.duration) {
        music.currentTime = (clickX / width) * music.duration;
    }
}

playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', () => {
    changeMusic(-1);
});
nextBtn.addEventListener('click', () => {
    changeMusic(1);
});
playerProgress.addEventListener('click', setProgressBar);

// Initial load without autoplay
loadMusic(songs[musicIndex]);
