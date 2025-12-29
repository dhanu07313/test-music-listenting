// Mock Data Generator
const genres = ['Pop', 'Lofi Hip Hop', 'Indie Rock', 'Jazz', 'Synthwave', 'Classical', 'R&B'];
const artists = [
    { name: 'The Midnight', genre: 'Synthwave', plays: 1250 },
    { name: 'Taylor Swift', genre: 'Pop', plays: 3400 },
    { name: 'Nujabes', genre: 'Lofi Hip Hop', plays: 980 },
    { name: 'Miles Davis', genre: 'Jazz', plays: 850 },
    { name: 'Arctic Monkeys', genre: 'Indie Rock', plays: 2100 }
];

// Helper to generate random int
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);

function generateGenreData() {
    return genres.map(genre => {
        const totalPlays = randomInt(500, 5000);
        const listeners = Math.floor(totalPlays * randomInt(0.4, 0.8)); // Approx 40-80% unique
        const avgDuration = (randomInt(150, 300) / 60).toFixed(2); // In minutes
        const skipRate = randomInt(5, 35); // Percentage
        
        return {
            genre,
            totalPlays,
            listeners,
            avgDuration,
            skipRate
        };
    }).sort((a, b) => b.totalPlays - a.totalPlays); // Sort desc
}

const genreData = generateGenreData();

// Calculate Aggregates
const totalPlays = genreData.reduce((sum, item) => sum + item.totalPlays, 0);
const uniqueListeners = genreData.reduce((sum, item) => sum + item.listeners, 0);
const avgDurationGlobal = (genreData.reduce((sum, item) => sum + parseFloat(item.avgDuration), 0) / genreData.length).toFixed(2);
const avgSkipRate = Math.round(genreData.reduce((sum, item) => sum + item.skipRate, 0) / genreData.length);

// Render Metrics
function renderMetrics() {
    document.getElementById('total-plays').textContent = totalPlays.toLocaleString();
    document.getElementById('unique-listeners').textContent = uniqueListeners.toLocaleString();
    document.getElementById('avg-duration').textContent = `${avgDurationGlobal}m`;
    document.getElementById('skip-rate').textContent = `${avgSkipRate}%`;
}

// Render Genre Table
function renderGenreTable() {
    const tbody = document.querySelector('#genre-table tbody');
    tbody.innerHTML = '';
    
    genreData.slice(0, 5).forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span style="font-weight: 600; color: #fff;">${item.genre}</span></td>
            <td>${item.totalPlays.toLocaleString()}</td>
            <td>${item.listeners.toLocaleString()}</td>
            <td>${item.avgDuration}m</td>
            <td>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <div style="width: 50px; height: 4px; background: #334155; border-radius: 2px; overflow: hidden;">
                        <div style="width: ${item.skipRate}%; height: 100%; background: ${item.skipRate > 20 ? '#ec4899' : '#10b981'};"></div>
                    </div>
                    <span>${item.skipRate}%</span>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render Top Artists
function renderArtists() {
    const list = document.getElementById('artist-list');
    list.innerHTML = '';
    
    artists.sort((a, b) => b.plays - a.plays).forEach((artist, index) => {
        const li = document.createElement('li');
        li.className = 'artist-item';
        // Using UI Avatars for mock images based on name
        const imgUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(artist.name)}&background=random&color=fff&size=80`;
        
        li.innerHTML = `
            <span class="artist-rank">${index + 1}</span>
            <img src="${imgUrl}" alt="${artist.name}" class="artist-img">
            <div class="artist-details">
                <h4>${artist.name}</h4>
                <p>${artist.genre} • ${artist.plays.toLocaleString()} plays</p>
            </div>
            <div style="margin-left: auto; font-weight: 600; color: var(--primary);">
               ${index === 0 ? '👑' : ''}
            </div>
        `;
        list.appendChild(li);
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    // Simulate loading delay for effect
    setTimeout(() => {
        renderMetrics();
        renderGenreTable();
        renderArtists();
    }, 600);
});
