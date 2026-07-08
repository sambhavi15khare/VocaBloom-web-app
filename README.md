# 🌸 Vocabloom

> **Grow your vocabulary one bloom at a time.**

Vocabloom is a full-stack vocabulary game inspired by Wordle, built using **Python, Flask, HTML, CSS, and JavaScript**. Players guess randomly generated English words across multiple difficulty levels while receiving real-time feedback through color-coded tiles, score tracking, streaks, and interactive gameplay.

Unlike a simple frontend game, Vocabloom uses a **Flask backend** to generate words, validate guesses against an English dictionary, and manage the game state.

---

## 📸 Preview
<img width="1920" height="1008" alt="image" src="https://github.com/user-attachments/assets/6bb30c01-4644-41c7-9a2b-41d0abece4f1" />


### Home Screen

<img width="1920" height="1008" alt="image" src="https://github.com/user-attachments/assets/c2c6ada1-1e48-4162-9e45-d71f8d3f96f7" />

### Gameplay

<img width="1920" height="1008" alt="image" src="https://github.com/user-attachments/assets/270cbd72-330b-48ff-8d8c-118e6e1b7708" />

### Winning Screen

<img width="1920" height="1008" alt="image" src="https://github.com/user-attachments/assets/4fb981af-e60a-4f40-ad14-20d0e8dafe56" />

### Losing Screen

<img width="1920" height="1008" alt="image" src="https://github.com/user-attachments/assets/4ecd614f-5468-4904-9224-aa7b0a716501" />

---

# ✨ Features

### 🎮 Gameplay

- Three difficulty levels
  - 🌸 Easy (5-letter words)
  - ✨ Medium (6-letter words)
  - 💎 Hard (7-letter words)

- Random word generation
- Interactive Wordle-style gameplay
- Dynamic board generation
- Color-coded letter feedback
- Keyboard-based input
- Invalid word detection
- Animated row shake for invalid guesses
- Random sassy comments after each attempt
- Win/Lose detection
- Secret word reveal after losing

---

### 📊 Dashboard

- Score tracking
- Current streak
- Best streak
- Persistent progress using Local Storage

---

### ⚙ Backend

- Flask REST API
- Random word generation
- Dictionary validation
- Game session management
- Guess evaluation

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

## Backend

- Python
- Flask
- Flask-CORS

## Libraries Used

| Library | Purpose |
|---------|---------|
| Flask | Backend web framework |
| Flask-CORS | Enables frontend-backend communication |
| WonderWords | Generates random English words |
| english-words | Validates user guesses against an English dictionary |

---

# 📂 Project Structure

```
Vocabloom/
│
├── app.py
├── game_logic.py
├── index.html
├── styles.css
├── script.js
├── requirements.txt
├── .gitignore
├── README.md
│
└── screenshots/
    ├── home.png
    ├── gameplay.png
    ├── win.png
    └── loss.png
```

---

# 🚀 Installation

## Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Vocabloom.git
```

---

## Navigate into the project

```bash
cd Vocabloom
```

---

## Install dependencies

```bash
pip install -r requirements.txt
```

---

## Start the Flask backend

```bash
python app.py
```

The backend runs on

```
http://127.0.0.1:5000
```

---

## Launch the frontend

Open `index.html` using **Live Server** in VS Code or any local web server.

---

# 🎮 How to Play

1. Select a difficulty.
2. Click **Start Blooming**.
3. Type your guess.
4. Press **Enter**.
5. Use the tile colors to improve your next guess.

### Color Guide

🟩 Correct letter in the correct position

🟨 Correct letter in the wrong position

⬜ Letter is not present in the word

---

# 🧠 How It Works

1. The frontend requests a new game from the Flask backend.
2. Flask generates a random word using **WonderWords**.
3. The player submits guesses through the frontend.
4. Flask validates each guess against the **english-words** dictionary.
5. The backend evaluates every letter and returns the result.
6. The frontend updates the board with colors and score information.

---

# 📌 Future Improvements

- Vocabulary definitions after each game
- Synonyms and antonyms
- Example sentence generation
- Daily Challenge mode
- Player statistics dashboard
- Achievements and badges
- Mobile on-screen keyboard
- Sound effects
- Dark mode
- Leaderboard
- User accounts

---

# 📚 Learning Outcomes

This project helped me gain practical experience with:

- Full-stack web development
- Flask REST APIs
- JavaScript DOM manipulation
- Asynchronous programming (Fetch API)
- Frontend and backend integration
- Game state management
- Local Storage
- Debugging asynchronous applications
- Responsive UI design

---

# 👩‍💻 Author

**Sambhavi Khare**

B.Tech – Computer Science Engineering (IoT, Cyber Security & Blockchain)

GitHub: https://github.com/sambhavi15khare

LinkedIn: https://linkedin.com/in/https://www.linkedin.com/in/sambhavi-khare-b324a52a5/

---


Feel free to use or modify it for learning purposes.

---

## ⭐ If you like this project

If you found Vocabloom interesting, consider giving the repository a ⭐.
