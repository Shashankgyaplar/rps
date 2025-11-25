// Game state
let playerScore = 0;
let cpuScore = 0;
let wins = 0;
let losses = 0;
let ties = 0;

const choices = ["rock", "paper", "scissor"];

// Icon mapping
const iconMap = {
    rock: "✊",
    paper: "✋",
    scissor: "✌️"
};

// DOM elements
const choiceBtns = document.querySelectorAll('.choice-btn');
const resultContainer = document.getElementById('resultContainer');
const playerChoiceIcon = document.getElementById('playerChoiceIcon');
const playerChoiceName = document.getElementById('playerChoiceName');
const cpuChoiceIcon = document.getElementById('cpuChoiceIcon');
const cpuChoiceName = document.getElementById('cpuChoiceName');
const resultMessage = document.getElementById('resultMessage');
const playAgainBtn = document.getElementById('playAgainBtn');
const playerScoreEl = document.getElementById('playerScore');
const cpuScoreEl = document.getElementById('cpuScore');
const winsEl = document.getElementById('wins');
const lossesEl = document.getElementById('losses');
const tiesEl = document.getElementById('ties');

// Event listeners for choice buttons
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const userChoice = btn.dataset.choice;
        playGame(userChoice);
    });
});

// Play again button
playAgainBtn.addEventListener('click', () => {
    resultContainer.classList.remove('show');
    // Re-enable choice buttons
    choiceBtns.forEach(btn => {
        btn.style.pointerEvents = 'auto';
        btn.style.opacity = '1';
    });
});

// Main game logic
function playGame(user) {
    // Disable choice buttons during result display
    choiceBtns.forEach(btn => {
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.5';
    });

    // Generate CPU choice
    const cpu = choices[Math.floor(Math.random() * choices.length)];

    // Update display
    playerChoiceIcon.textContent = iconMap[user];
    playerChoiceName.textContent = user.charAt(0).toUpperCase() + user.slice(1);
    cpuChoiceIcon.textContent = iconMap[cpu];
    cpuChoiceName.textContent = cpu.charAt(0).toUpperCase() + cpu.slice(1);

    // Determine winner
    let result;
    if (user === cpu) {
        result = "tie";
        resultMessage.textContent = "It's a Tie! 🤝";
        resultMessage.className = "result-message tie";
        ties++;
        tiesEl.textContent = ties;
    } else if (
        (user === "rock" && cpu === "scissor") ||
        (user === "paper" && cpu === "rock") ||
        (user === "scissor" && cpu === "paper")
    ) {
        result = "win";
        resultMessage.textContent = "You Win! 🎉";
        resultMessage.className = "result-message win";
        playerScore++;
        wins++;
        playerScoreEl.textContent = playerScore;
        winsEl.textContent = wins;
        animateScore(playerScoreEl);
    } else {
        result = "lose";
        resultMessage.textContent = "You Lose! 😢";
        resultMessage.className = "result-message lose";
        cpuScore++;
        losses++;
        cpuScoreEl.textContent = cpuScore;
        lossesEl.textContent = losses;
        animateScore(cpuScoreEl);
    }

    // Show result container with animation
    setTimeout(() => {
        resultContainer.classList.add('show');
    }, 100);
}

// Animate score update
function animateScore(element) {
    element.style.transform = 'scale(1.3)';
    element.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (resultContainer.classList.contains('show')) {
        if (e.key === 'Enter' || e.key === ' ') {
            playAgainBtn.click();
        }
        return;
    }

    switch (e.key.toLowerCase()) {
        case 'r':
            document.querySelector('[data-choice="rock"]').click();
            break;
        case 'p':
            document.querySelector('[data-choice="paper"]').click();
            break;
        case 's':
            document.querySelector('[data-choice="scissor"]').click();
            break;
    }
});

// Add visual feedback for keyboard shortcuts
document.addEventListener('DOMContentLoaded', () => {
    // Create keyboard hint
    const keyboardHint = document.createElement('div');
    keyboardHint.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        padding: 15px;
        color: #b8b8d1;
        font-size: 0.9rem;
        font-family: 'Outfit', sans-serif;
        z-index: 1000;
        animation: fadeInUp 0.8s ease-out 1s backwards;
    `;
    keyboardHint.innerHTML = `
        <div style="margin-bottom: 5px; font-weight: 600; color: #667eea;">Keyboard Shortcuts:</div>
        <div><kbd style="background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 3px; font-size: 0.8rem;">R</kbd> = Rock</div>
        <div><kbd style="background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 3px; font-size: 0.8rem;">P</kbd> = Paper</div>
        <div><kbd style="background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 3px; font-size: 0.8rem;">S</kbd> = Scissors</div>
    `;
    document.body.appendChild(keyboardHint);
});
