# 🎮 Rock Paper Scissors - Modern Web Game

A stunning, interactive Rock Paper Scissors game built with vanilla HTML, CSS, and JavaScript. Features a beautiful glassmorphism design, smooth animations, and real-time score tracking.

![Game Preview](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## ✨ Features

- 🎨 **Premium Design** - Modern glassmorphism UI with vibrant gradients
- ⚡ **Smooth Animations** - Buttery smooth transitions and micro-interactions
- 📊 **Score Tracking** - Real-time score board with win/loss/tie statistics
- ⌨️ **Keyboard Shortcuts** - Quick play using R/P/S keys
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🎯 **Interactive Feedback** - Visual feedback for every game action
- 🌈 **Animated Background** - Dynamic floating gradient orbs
- ♿ **Accessible** - Semantic HTML and keyboard navigation support

## 🎮 How to Play

1. Choose your weapon: **Rock**, **Paper**, or **Scissors**
2. The CPU will make its choice randomly
3. See the battle unfold with beautiful animations
4. Track your wins, losses, and ties in real-time
5. Click "Play Again" or press Enter to start a new round

### Game Rules

- ✊ **Rock** beats ✌️ Scissors
- ✋ **Paper** beats ✊ Rock
- ✌️ **Scissors** beats ✋ Paper

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `R` | Select Rock |
| `P` | Select Paper |
| `S` | Select Scissors |
| `Enter` / `Space` | Play Again (after game) |

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required!

### Installation

1. Clone the repository
```bash
git clone https://github.com/shashankgyaplar/rock-paper-scissors.git
```

2. Navigate to the project directory
```bash
cd rock-paper-scissors
```

3. Open `index.html` in your browser
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

That's it! No build process, no dependencies, just pure vanilla web technologies.

## 📁 Project Structure

```
rock-paper-scissors/
├── index.html          # Main HTML structure
├── style.css           # Styling with glassmorphism effects
├── game.js             # Game logic and interactions
├── script2.js          # Original CLI version (Node.js)
└── README.md           # Project documentation
```

## 🎨 Design Highlights

### Color Palette
- **Primary Gradient**: Purple to Pink (`#667eea` → `#764ba2`)
- **Success Gradient**: Green to Cyan (`#43e97b` → `#38f9d7`)
- **Danger Gradient**: Pink to Yellow (`#fa709a` → `#fee140`)
- **Background**: Deep Dark (`#0f0f23`)

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Glassmorphism, gradients, animations
- **Vanilla JavaScript** - Game logic, DOM manipulation
- **Google Fonts** - Outfit font family

### Key CSS Features
- Glassmorphism effects with backdrop blur
- Gradient text using background-clip
- CSS Grid for responsive layouts
- Keyframe animations for smooth transitions
- CSS custom properties (variables) for maintainability

## 🎯 Game Logic

The game implements the classic Rock Paper Scissors logic:

```javascript
// CPU generates random choice
const cpu = choices[Math.floor(Math.random() * choices.length)];

// Win condition
if ((user === "rock" && cpu === "scissor") ||
    (user === "paper" && cpu === "rock") ||
    (user === "scissor" && cpu === "paper")) {
    // Player wins!
}
```

## 📱 Responsive Design

The game is fully responsive with breakpoints for:
- 📱 Mobile devices (< 480px)
- 📱 Tablets (< 768px)
- 💻 Desktop (> 768px)

## 🔮 Future Enhancements

- [ ] Add sound effects for game actions
- [ ] Implement best-of-3 or best-of-5 rounds
- [ ] Add multiplayer mode (player vs player)
- [ ] Dark/Light theme toggle
- [ ] Confetti animation for wins
- [ ] Local storage for persistent statistics
- [ ] Difficulty levels (easy, medium, hard)
- [ ] Tournament mode

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/rock-paper-scissors/issues).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).


## 🙏 Acknowledgments

- Design inspiration from modern web design trends
- Glassmorphism effect technique
- Google Fonts for typography
- The classic Rock Paper Scissors game

---

<div align="center">

**⭐ Star this repo if you like it! ⭐**

Made with ❤️ and JavaScript

</div>
