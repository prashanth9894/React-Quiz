# React Quiz Application 🚀

A modern, interactive quiz application built with React and Vite. This application features a premium UI constructed with glassmorphism aesthetics, dynamic background animations, and responsive layouts.

## 🌟 Features

- **Lifted State Architecture**: The core quiz state is elegantly lifted to a central `Quiz` component, ensuring synchronized communication between child UI controls.
- **Dynamic Real-time Scoring**: Responses are tracked live using an answers dictionary, and the ongoing score is continuously computed in real-time.
- **Responsive Premium Design**: Features glassmorphism panels, CSS-driven gradient backgrounds, subtle interactive micro-animations, and modern `Outfit` typography.
- **Interactive Component Splitting**: UI logic is well-encapsulated into distinct chunks (`QuestionCard` and `ScoreBoard`).
- **Progress Tracking**: Includes a dynamic visual progress bar indicating quiz completion.

## 📁 Repository Structure

```text
src/
├── components/          # Reusable UI React Components
│   ├── QuestionCard.jsx # Interactive multi-choice selector
│   ├── Quiz.jsx         # Parent orchestrator mapping the State logic
│   └── ScoreBoard.jsx   # Presentation screen mapping user metrics
├── data/                
│   └── questions.js     # Mock JSON-like array for modular quiz content
├── App.jsx              # Root component mount
├── index.css            # Central stylesheet for CSS properties & animations
└── main.jsx             # React DOM bindings
```

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Ensure you have Node.js and NPM installed on your machine.
- npm (Node Package Manager)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/prashanth9894/React-Quiz.git
   ```
2. Navigate to the project directory
   ```bash
   cd React-Quiz
   ```
3. Install NPM dependencies
   ```bash
   npm install
   ```
4. Start the interactive Vite development server
   ```bash
   npm run dev
   ```

## 💡 How It Works (The Logic)

1. The parent `Quiz.jsx` maintains three distinct pieces of state: `answers` (Object/Dictionary), `currentIndex` (Number), and `isFinished` (Boolean).
2. The `QuestionCard` component receives the active question structure through Props and registers interactions through the `onSelectOption` callback.
3. Once the `onSelectOption` event bubbles up, the `Quiz` leverages it to mutate the `answers` dictionary which automatically re-computes the score on re-renders.

## 🛠️ Built With

* [React](https://reactjs.org/)
* [Vite](https://vitejs.dev/)
* Vanilla CSS Modules (Glassmorphism & Gradients)
