// 1. Array of 4 Songs with Data & Lyrics
const songs = [
    {
        name: 'song', 
        title: 'KHAT',
        artist: 'Navjot Ahuja',
        lyrics: [
            { time: 0, text: "Music...🎵🎵 " },
            { time: 3, text: "Teri baatein nasamajh si" },
            { time: 7, text: "phir bhi jaayaz lag rahi hai" },
            { time: 13, text: "Tu pareshan kar rahi hai" },
            { time: 19, text: "phir bhi masoom lag rahi hai" },
            { time: 23, text: "Tere liye mandir jaaun" },
            { time: 28, text: "Tere naam ka dia jalaaun" },
            { time: 34, text: "Hasta rahe tu chaahe jo ho" },
            { time: 39, text: "Teri hasi ko nazar na lage" },
            {time:  44, text:"Kaagaz ke phool laau terе liye"},
            {time:  51, text:"Khat likhu tere liye....."},
        ]
    },
    {
        name: 'song2',
        title: 'Jeeny Laga Hoon',
        artist: 'Atif Aslam',
        lyrics: [
            { time: 0, text: "Main Mera Dil Aur Tum Ho Yahaan" },
            { time: 5, text: "Phir Kyun Ho Palkein Jhukayein Wahan" },
            { time: 10, text: "Tum Sa Haseen Pehle Dekha Nahin" },
            { time:15,  text:"Tum Isse Pehle The Jane Kahaan"},
            { time:21, text:"Jeene Laga Hoon Pehle Se Zyada"},
            {time:27, text:"Pehle Se Zyada Tum Pe Marne Laga"},

        ]
    },
    {
        name: 'song3',
        title: 'kalank',
        artist: 'Arijit Singh',
        lyrics: [
            { time: 0, text: "Jo tere na huye to, kisike naa rahenge" },
            { time: 8, text: "Deewani tu meri, main tera pagal piya" },
            {time:17, text: "Hazaron mein kisi ko takdir aisi"},
            {time:25,text:"Mili hai ek ranjha aur heer jaisi"},
            {time:33, text:"Na jaane ye jamana, kyun chaahe re mitaana"},
            {time:41, text:"Kalank nahi ishq hai kajal piya"},
            {time:49,text:"Kalank nahi ishq hai kajal piya"},
            {time:58,text:"Piyaaa......🎵🎵🎵  "}


        ]
    },
    {
        name: 'song4',
        title: 'Departure Lane',
        artist: 'Talha Anjum',
        lyrics: [
            { time: 0, text: "Khushfehmiyan hain, khud se bani hain" },
            { time: 6, text: "Kuch kami hai toh......🎵🎵🎵" },
            {time:10, text:"Main bhi yahaan hoon, woh bhi yahin hai"},
            {time:15, text:"Kya woh nahi hai jo?.....🎵🎵🎵 "},
            {time:19, text:"Kya woh teri-meri be-takallufi?"},
            {time:22, text:"Ya woh duniya mein sabse sar-kashi"},
            {time:25, text:"Tu pariyon si kaisi nazneen"},
            {time:27, text:"Ki dil ne zehan ki na suni"},
            {time:30, text:"Khuda ne yeh hawayehin tere sang kardi"},
            {time:32, text:"Tu woh jo be-rang ko bhi rang karti"},
            {time:34, text:"Tu woh jo mujhe haasil hi nahi"},
            {time:37, text:"Main karoon tujhe kaise yeh bayaan?"},
            {time:40, text:"Meri jaan, meri jaan, tu na jaa"},
            {time:42, text:"Abhi karz hai tujhpe woh waada"},
            {time:45, text:"Meri jaan, mujhe kya hi pata tha"},
            {time:47, text:"Rang badle yeh kaise aasmaan"},
                ]
    }
];

// 2. DOM Elements Selection
const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('total-duration');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const lyricsContainer = document.getElementById('lyrics-container');
const volumeSlider = document.getElementById('volume');
const playlistContainer = document.getElementById('playlist');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let currentSongIndex = 0;

// 3. Generate Sidebar Playlist UI
function initPlaylist() {
    playlistContainer.innerHTML = '';
    songs.forEach((song, index) => {
        const trackDiv = document.createElement('div');
        trackDiv.classList.add('track-item');
        if (index === currentSongIndex) trackDiv.classList.add('active-track');
        
        trackDiv.innerHTML = `
            <h4>${song.title}</h4>
            <p>${song.artist}</p>
        `;
        
        // Click to change song
        trackDiv.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(songs[currentSongIndex]);
            audio.play();
            playPauseBtn.innerText = '⏸';
        });
        
        playlistContainer.appendChild(trackDiv);
    });
}

// 4. Load Selected Song Details & Lyrics
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    if (song.name === 'song') {
        audio.src = 'khat.mp3'; // Aapka pehla gaana (khat.mp3)
    } 
    else if (song.name === 'song2') {
        audio.src = 'jeene_laga_hoon.mp3'; // Doosra gaana
    } 
    else if (song.name === 'song3') {
        audio.src = 'Kalank.mp3'; // Teesra gaana
    } 
    else if (song.name === 'song4') {
        audio.src = 'DEPARTURE_LANE.mp3'; // Chautha gaana
    }

    // Clear and generate lyrics
    lyricsContainer.innerHTML = '';
    song.lyrics.forEach((line, index) => {
        const p = document.createElement('p');
        p.innerText = line.text;
        p.classList.add('lyric-line');
        p.setAttribute('id', `line-${index}`);
        lyricsContainer.appendChild(p);
    });

    // Update active style in sidebar list
    const tracks = document.querySelectorAll('.track-item');
    tracks.forEach((track, idx) => {
        if (idx === currentSongIndex) {
            track.classList.add('active-track');
        } else {
            track.classList.remove('active-track');
        }
    });
}

// Initial Setup
initPlaylist();
loadSong(songs[currentSongIndex]);

// 5. Play / Pause Control
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.innerText = '⏸';
    } else {
        audio.pause();
        playPauseBtn.innerText = '▶';
    }
});

// Next & Prev Controls
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(songs[currentSongIndex]);
    audio.play();
    playPauseBtn.innerText = '⏸';
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(songs[currentSongIndex]);
    audio.play();
    playPauseBtn.innerText = '⏸';
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
audio.addEventListener('ended', nextSong); // Autoplay next song

// Helper Function to Format Time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// 6. Time Update (Progress Bar + Lyrics Sync)
audio.addEventListener('timeupdate', () => {
    if (!isNaN(audio.duration)) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;
        currentTimeEl.innerText = formatTime(audio.currentTime);
        durationEl.innerText = formatTime(audio.duration);

        const currentSong = songs[currentSongIndex];
        let activeIndex = -1;

        for (let i = 0; i < currentSong.lyrics.length; i++) {
            if (audio.currentTime >= currentSong.lyrics[i].time) {
                activeIndex = i;
            } else {
                break;
            }
        }

        if (activeIndex !== -1) {
            const allLines = document.querySelectorAll('.lyric-line');
            allLines.forEach(line => line.classList.remove('active'));

            const activeLine = document.getElementById(`line-${activeIndex}`);
            if (activeLine) {
                activeLine.classList.add('active');
                lyricsContainer.scrollTop = activeLine.offsetTop - lyricsContainer.offsetTop - 50;
            }
        }
    }
});

// Seek Audio
progress.addEventListener('input', () => {
    audio.currentTime = (progress.value * audio.duration) / 100;
});

// Volume
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});