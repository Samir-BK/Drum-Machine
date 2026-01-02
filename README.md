# 🥁 Drum Machine

A responsive and interactive drum machine web application built with vanilla JavaScript. Play drum sounds by clicking on pads or using your keyboard!

![Drum Machine Demo](https://img.shields.io/badge/status-active-success.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🎵 Features

- **9 Unique Drum Sounds**: High-quality audio samples including heaters, claps, hi-hats, and kicks
- **Dual Input Methods**: Play sounds by clicking drum pads or using keyboard keys (Q, W, E, A, S, D, Z, X, C)
- **Real-time Display**: Shows the name of the currently playing sound
- **Responsive Design**: Works seamlessly across different screen sizes
- **Instant Replay**: Sounds can be triggered repeatedly without delay

## 🚀 Live Demo

[View Live Demo](https://samir-bk.github.io/Drum-Machine/) _(Update with your GitHub Pages link)_

## Screenshots

![alt text](image.png)

## 🎮 How to Use

1. **Click Method**: Simply click on any drum pad to play the corresponding sound
2. **Keyboard Method**: Press the keys Q, W, E, A, S, D, Z, X, or C on your keyboard
3. **Watch the Display**: The display shows which sound is currently playing

### Keyboard Layout

```
Q - Heater 1    W - Heater 2    E - Heater 3
A - Heater 4    S - Clap        D - Open Hi-Hat
Z - Kick-n-Hat  X - Kick        C - Closed Hi-Hat
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and audio elements
- **CSS3**: Styling and layout
- **Vanilla JavaScript**: DOM manipulation and event handling
- **Audio API**: For playing sound files

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/Samir-BK/Drum-Machine.git
```

2. Navigate to the project directory:

```bash
cd Drum-Machine
```

3. Open `index.html` in your web browser:

```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

Or simply double-click the `index.html` file.

## 📂 Project Structure

```
Drum-Machine/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── script.js       # JavaScript functionality
└── README.md       # Project documentation
```

## 💡 Key Implementation Details

- **Event Listeners**: Separate handlers for click and keyboard events
- **Audio Control**: Uses `currentTime = 0` to enable instant sound replay
- **Dynamic Display**: Updates in real-time to show the active sound name
- **Keyboard Integration**: Captures keydown events and maps them to audio elements

## 🎯 Project Goals

This project was built as part of the [freeCodeCamp Front End Development Libraries Certification](https://www.freecodecamp.org/learn/front-end-development-libraries/). It demonstrates:

- DOM manipulation
- Event handling
- Audio API usage
- Responsive web design
- Clean, maintainable code structure

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Samir-BK/Drum-Machine/issues).

## 📝 License

This project is [MIT](https://choosealicense.com/licenses/mit/) licensed.

## 👤 Author

**Samir BK**

- GitHub: [@Samir-BK](https://github.com/Samir-BK)

## 🙏 Acknowledgments

- Audio samples provided by [freeCodeCamp](https://www.freecodecamp.org/)
- Inspired by classic drum machine interfaces
- Built as part of the freeCodeCamp curriculum

---

⭐️ If you like this project, please give it a star!
