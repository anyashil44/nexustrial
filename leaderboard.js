// NEXUS TRIALS - Leaderboard JavaScript
// Loading, sorting, filtering, and displaying leaderboard data

let currentSort = 'score';
let currentFilter = 'all';

// ==================== LOAD LEADERBOARD ====================
function loadLeaderboard() {
    const leaderboard = GameUtils.getLeaderboard();
    
    // Apply filter
    let filteredData = leaderboard;
    if (currentFilter !== 'all') {
        filteredData = leaderboard.filter(entry => entry.game === currentFilter);
    }
    
    // Apply sort
    filteredData = sortLeaderboard(filteredData, currentSort);
    
    // Display
    displayLeaderboard(filteredData);
    
    // Update stats
    updateLeaderboardStats(leaderboard);
}

// ==================== SORT LEADERBOARD ====================
function sortLeaderboard(data, sortBy) {
    const sorted = [...data];
    
    switch(sortBy) {
        case 'score':
            sorted.sort((a, b) => b.score - a.score);
            break;
        case 'date':
            sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'game':
            sorted.sort((a, b) => a.game.localeCompare(b.game));
            break;
    }
    
    // Re-assign ranks after sorting
    sorted.forEach((entry, index) => {
        entry.rank = index + 1;
    });
    
    return sorted;
}

// ==================== DISPLAY LEADERBOARD ====================
function displayLeaderboard(data) {
    const tbody = document.getElementById('leaderboard-body');
    if (!tbody) return;
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                    <i class="fas fa-skull" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                    NO SURVIVORS RECORDED YET
                    <br><br>
                    <span style="font-size: 0.9rem;">Be the first to enter the arena and claim your place.</span>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = '';
    
    data.forEach((entry, index) => {
        const tr = document.createElement('tr');
        
        // Add rank class for top 3
        if (entry.rank === 1) tr.classList.add('rank-1');
        if (entry.rank === 2) tr.classList.add('rank-2');
        if (entry.rank === 3) tr.classList.add('rank-3');
        
        // Rank with medal icons
        let rankDisplay = entry.rank;
        if (entry.rank === 1) rankDisplay = '<i class="fas fa-trophy" style="color: gold;"></i> ' + entry.rank;
        if (entry.rank === 2) rankDisplay = '<i class="fas fa-medal" style="color: silver;"></i> ' + entry.rank;
        if (entry.rank === 3) rankDisplay = '<i class="fas fa-medal" style="color: #cd7f32;"></i> ' + entry.rank;
        
        // Format date
        const date = new Date(entry.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });
        
        tr.innerHTML = `
            <td><strong>${rankDisplay}</strong></td>
            <td style="font-family: 'Orbitron', sans-serif; color: var(--neon-cyan);">${entry.name}</td>
            <td>${entry.game}</td>
            <td class="animated-score" data-score="${entry.score}"><strong>${entry.score.toLocaleString()}</strong></td>
            <td style="color: var(--text-muted);">${formattedDate}</td>
        `;
        
        tbody.appendChild(tr);
        
        // Animate score counting
        setTimeout(() => {
            animateScore(tr.querySelector('.animated-score'), entry.score);
        }, index * 50);
    });
}

// ==================== ANIMATE SCORE ====================
function animateScore(element, targetScore) {
    const duration = 1000;
    const startTime = Date.now();
    
    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentScore = Math.floor(targetScore * progress);
        element.querySelector('strong').textContent = currentScore.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

// ==================== UPDATE STATS ====================
function updateLeaderboardStats(data) {
    const totalPlayers = document.getElementById('total-players');
    const totalGames = document.getElementById('total-games');
    const topScore = document.getElementById('top-score');
    
    if (totalPlayers) {
        const uniquePlayers = [...new Set(data.map(entry => entry.name))].length;
        animateStatCounter(totalPlayers, uniquePlayers);
    }
    
    if (totalGames) {
        animateStatCounter(totalGames, data.length);
    }
    
    if (topScore && data.length > 0) {
        const highest = Math.max(...data.map(entry => entry.score));
        animateStatCounter(topScore, highest);
    }
}

function animateStatCounter(element, target) {
    const duration = 1500;
    const startTime = Date.now();
    
    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(target * progress);
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

// ==================== FILTER FUNCTIONS ====================
function filterByGame(game) {
    currentFilter = game;
    loadLeaderboard();
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// ==================== SORT FUNCTIONS ====================
function sortBy(sortType) {
    currentSort = sortType;
    loadLeaderboard();
    
    // Update active sort button
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// ==================== CLEAR LEADERBOARD ====================
function confirmClearLeaderboard() {
    const confirmed = confirm('⚠️ WARNING: This will permanently delete all leaderboard data. This action cannot be undone. Are you sure?');
    
    if (confirmed) {
        GameUtils.clearLeaderboard();
        loadLeaderboard();
        
        if (typeof window.NexusUtils !== 'undefined') {
            window.NexusUtils.showNotification('Leaderboard cleared', 'success');
        }
    }
}

// ==================== GENERATE DEMO SCORES ====================
function generateDemoScores() {
    GameUtils.generateDemoScores();
    loadLeaderboard();
}

// ==================== EXPORT TO CSV ====================
function exportLeaderboard() {
    const leaderboard = GameUtils.getLeaderboard();
    
    if (leaderboard.length === 0) {
        alert('No data to export');
        return;
    }
    
    let csv = 'Rank,Player,Game,Score,Date\n';
    
    leaderboard.forEach(entry => {
        const date = new Date(entry.date).toLocaleDateString();
        csv += `${entry.rank},"${entry.name}","${entry.game}",${entry.score},"${date}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-trials-leaderboard.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    if (typeof window.NexusUtils !== 'undefined') {
        window.NexusUtils.showNotification('Leaderboard exported!', 'success');
    }
}

// ==================== INIT ON PAGE LOAD ====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('leaderboard-body')) {
        loadLeaderboard();
    }
});

// Export functions
window.LeaderboardUtils = {
    loadLeaderboard,
    filterByGame,
    sortBy,
    confirmClearLeaderboard,
    generateDemoScores,
    exportLeaderboard
};
