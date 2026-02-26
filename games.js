// NEXUS TRIALS - Games JavaScript
// Score management, game utilities, modal system

// ==================== LEADERBOARD STORAGE ====================
const LEADERBOARD_KEY = 'nexusTrialsLeaderboard';

// Save score to localStorage
function saveScore(playerName, gameName, score) {
    if (!playerName || !gameName || score === undefined) {
        console.error('Invalid score data');
        return false;
    }
    
    const leaderboard = getLeaderboard();
    
    const newEntry = {
        id: Date.now() + Math.random(),
        name: playerName,
        game: gameName,
        score: parseInt(score),
        date: new Date().toISOString(),
        timestamp: Date.now()
    };
    
    leaderboard.push(newEntry);
    
    // Sort by score descending
    leaderboard.sort((a, b) => b.score - a.score);
    
    // Add ranks
    leaderboard.forEach((entry, index) => {
        entry.rank = index + 1;
    });
    
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
    return true;
}

// Get leaderboard from localStorage
function getLeaderboard() {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    return data ? JSON.parse(data) : [];
}

// Clear leaderboard
function clearLeaderboard() {
    localStorage.removeItem(LEADERBOARD_KEY);
}

// Get player name from localStorage
function getPlayerName() {
    return localStorage.getItem('nexusPlayer') || null;
}

// Set player name to localStorage
function setPlayerName(name) {
    localStorage.setItem('nexusPlayer', name);
}

// ==================== GAME MODAL SYSTEM ====================
const gamesData = [
    {
        id: 'reaction',
        name: 'Reaction Trial',
        difficulty: 'Hard',
        dangerLevel: 75,
        description: 'Test your reflexes under extreme pressure. React faster than the speed of thought or face elimination.',
        fullDescription: 'In the Reaction Trial, your neural pathways will be pushed to their absolute limits. A screen will flash with no warning. Your task? Click immediately. Hesitate for even a fraction of a second, and you risk elimination. Only those with lightning-fast reflexes survive this trial.',
        rules: [
            'Wait for the screen to flash neon color',
            'Click as fast as possible when flash appears',
            'Reaction time under 400ms = SURVIVED',
            'Reaction time over 600ms = ELIMINATED',
            'False clicks (before flash) = penalty round',
            'Complete 5 rounds for final score'
        ],
        link: 'game-reaction.html',
        icon: 'fa-bolt'
    },
    {
        id: 'memory',
        name: 'Memory Grid',
        difficulty: 'Medium',
        dangerLevel: 60,
        description: 'Remember complex patterns in seconds. Your cognitive abilities determine survival.',
        fullDescription: 'The Memory Grid challenges your mental capacity to store and recall visual sequences. Cells will light up in a specific pattern. You must recreate that pattern exactly. Each level increases complexity. Three mistakes and you are eliminated from the Nexus.',
        rules: [
            'Watch cells flash in sequence',
            'Click cells in exact same order',
            'Start with 3 cells, increases each level',
            'You have 3 lives (wrong click = lose life)',
            '3 wrong clicks = GAME OVER',
            'Score based on levels completed and accuracy'
        ],
        link: 'game-memory.html',
        icon: 'fa-brain'
    },
    {
        id: 'survival',
        name: 'Survival Clicker',
        difficulty: 'Extreme',
        dangerLevel: 90,
        description: 'Hunt or be hunted. Click targets before they vanish. Miss and pay the price.',
        fullDescription: 'The arena will spawn hostile targets at random locations. Your objective: eliminate them before they disappear. Each miss lowers your score. Build combo chains for multipliers. Survive 60 seconds of increasing chaos.',
        rules: [
            '60-second countdown timer',
            'Click glowing targets before they disappear',
            'Hit = +10 points, Miss = -5 points',
            'Combo multiplier: 3 hits = 1.5x, 5 hits = 2x',
            'Targets appear faster as time progresses',
            'Survive the full minute for maximum score'
        ],
        link: 'game-survival.html',
        icon: 'fa-crosshairs'
    },
    {
        id: 'escape',
        name: 'Escape Timer',
        difficulty: 'Hard',
        dangerLevel: 80,
        description: 'Solve puzzles under pressure. The clock is your enemy. Fail and be eliminated.',
        fullDescription: 'You are trapped in the Nexus simulation. Three stages stand between you and freedom. Number ordering, color sequences, and rapid math. Complete all three before the 90-second timer expires or face permanent elimination.',
        rules: [
            '90-second countdown for all 3 stages',
            'Stage 1: Arrange tiles 1-9 in correct order',
            'Stage 2: Match color sequence shown briefly',
            'Stage 3: Solve 5 math questions rapidly',
            'Complete all stages before timer expires = ESCAPE',
            'Fail any stage = ELIMINATED'
        ],
        link: 'game-escape.html',
        icon: 'fa-clock'
    },
    {
        id: 'neural',
        name: 'Neural Sync',
        difficulty: 'Medium',
        dangerLevel: 65,
        description: 'Synchronize with the Nexus neural network. Speed and precision required.',
        fullDescription: 'Neural Sync tests your ability to interface with the Nexus system. React to visual stimuli with perfect timing. The network adapts to your performance, increasing difficulty dynamically.',
        rules: [
            'Similar to Reaction Trial with adaptive difficulty',
            'System learns your response patterns',
            'Difficulty increases based on performance',
            'Maintain sync above 70% to survive',
            'Multiple rounds with increasing complexity'
        ],
        link: 'game-reaction.html',
        icon: 'fa-radiation'
    },
    {
        id: 'shadow',
        name: 'Shadow Protocol',
        difficulty: 'Extreme',
        dangerLevel: 95,
        description: 'Navigate through shadowy sequences. One wrong move means elimination.',
        fullDescription: 'The Shadow Protocol is the most feared trial in the Nexus. Patterns appear and disappear in microseconds. Your memory must be flawless. Elite survivors only.',
        rules: [
            'Advanced Memory Grid variant',
            'Patterns shown for shorter duration',
            'Sequences up to 15+ cells',
            'Only 2 lives available',
            'No time limit but pressure is immense',
            'Top scorers enter the Hall of Survivors'
        ],
        link: 'game-memory.html',
        icon: 'fa-shield'
    }
];

// Open game modal
function openGameModal(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;
    
    const modal = document.getElementById('game-modal');
    if (!modal) return;
    
    document.getElementById('modal-game-name').textContent = game.name;
    document.getElementById('modal-game-difficulty').textContent = game.difficulty;
    document.getElementById('modal-game-description').textContent = game.fullDescription;
    
    const rulesList = document.getElementById('modal-game-rules');
    rulesList.innerHTML = '';
    game.rules.forEach(rule => {
        const li = document.createElement('li');
        li.textContent = rule;
        li.style.marginBottom = '0.5rem';
        rulesList.appendChild(li);
    });
    
    const playBtn = document.getElementById('modal-play-btn');
    playBtn.onclick = () => {
        window.location.href = game.link;
    };
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close game modal
function closeGameModal() {
    const modal = document.getElementById('game-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ==================== GAME UTILITIES ====================

// Show game result modal
function showGameResult(score, gameName, result) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.modal').remove(); document.body.style.overflow='auto';">
                <i class="fas fa-times"></i>
            </button>
            <h2 class="text-center" style="color: ${result === 'SURVIVED' || result === 'ESCAPED' ? 'var(--neon-green)' : 'var(--neon-red)'}; font-size: 2.5rem; margin-bottom: 1rem; text-shadow: 0 0 20px ${result === 'SURVIVED' || result === 'ESCAPED' ? 'var(--neon-green)' : 'var(--neon-red)'};">
                ${result}
            </h2>
            <h3 class="text-center" style="margin-bottom: 2rem;">
                ${gameName}
            </h3>
            <div class="text-center" style="margin-bottom: 2rem;">
                <div style="font-size: 4rem; font-family: 'Orbitron', sans-serif; color: var(--neon-cyan); text-shadow: 0 0 30px var(--neon-cyan);">
                    ${score}
                </div>
                <div style="color: var(--text-muted); margin-top: 0.5rem;">
                    FINAL SCORE
                </div>
            </div>
            <div id="name-input-section">
                <p class="text-center" style="margin-bottom: 1rem;">Enter your name to save score:</p>
                <input type="text" id="player-name-input" class="neon-input" placeholder="Your Name" />
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="neon-btn neon-btn-green" onclick="saveGameScore('${gameName}', ${score})">
                        SAVE SCORE
                    </button>
                    <button class="neon-btn neon-btn-red" onclick="window.location.href='games.html'">
                        BACK TO GAMES
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Focus on input
    setTimeout(() => {
        document.getElementById('player-name-input').focus();
    }, 100);
    
    // Enter key to save
    document.getElementById('player-name-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveGameScore(gameName, score);
        }
    });
}

// Save game score from result modal
function saveGameScore(gameName, score) {
    const nameInput = document.getElementById('player-name-input');
    const playerName = nameInput.value.trim();
    
    if (!playerName) {
        nameInput.style.borderColor = 'var(--neon-red)';
        nameInput.style.boxShadow = '0 0 20px var(--neon-red)';
        return;
    }
    
    saveScore(playerName, gameName, score);
    setPlayerName(playerName);
    
    // Show success message
    const nameSection = document.getElementById('name-input-section');
    nameSection.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--neon-green); text-shadow: 0 0 30px var(--neon-green);"></i>
            <h3 style="color: var(--neon-green); margin: 1rem 0;">SCORE SAVED!</h3>
            <p style="margin-bottom: 2rem;">Your achievement has been recorded in the Nexus.</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="neon-btn" onclick="window.location.href='leaderboard.html'">
                    VIEW LEADERBOARD
                </button>
                <button class="neon-btn neon-btn-pink" onclick="window.location.href='games.html'">
                    PLAY AGAIN
                </button>
            </div>
        </div>
    `;
}

// Generate random scores for demo
function generateDemoScores() {
    const names = [
        'SHADOW_WALKER', 'NEON_PHANTOM', 'CYBER_REAPER', 'VOID_HUNTER',
        'PULSE_STRIKER', 'GHOST_PROTOCOL', 'NEXUS_ELITE', 'DARK_CIPHER',
        'QUANTUM_FURY', 'VOLTAGE_VIPER', 'PRISM_ASSASSIN', 'OMEGA_BLADE',
        'TITAN_ZERO', 'ECHO_WRAITH', 'NOVA_SPECTER', 'STORM_BREAKER'
    ];
    
    const games = ['Reaction Trial', 'Memory Grid', 'Survival Clicker', 'Escape Timer', 'Neural Sync', 'Shadow Protocol'];
    
    for (let i = 0; i < 10; i++) {
        const name = names[Math.floor(Math.random() * names.length)];
        const game = games[Math.floor(Math.random() * games.length)];
        const score = Math.floor(Math.random() * 5000) + 1000;
        saveScore(name, game, score);
    }
    
    if (typeof window.NexusUtils !== 'undefined') {
        window.NexusUtils.showNotification('Demo scores generated!', 'success');
    }
    
    // Reload leaderboard if on that page
    if (typeof loadLeaderboard === 'function') {
        loadLeaderboard();
    }
}

// Export functions
window.GameUtils = {
    saveScore,
    getLeaderboard,
    clearLeaderboard,
    getPlayerName,
    setPlayerName,
    openGameModal,
    closeGameModal,
    showGameResult,
    saveGameScore,
    generateDemoScores,
    gamesData
};
