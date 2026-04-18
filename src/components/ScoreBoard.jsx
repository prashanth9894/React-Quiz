import React from 'react';

export default function ScoreBoard({ score, total, onRestart }) {
  const percentage = (score / total) * 100;
  let icon = '🎉';
  let message = 'Excellent Work!';
  
  if (percentage < 50) {
    icon = '📚';
    message = 'Keep Learning!';
  } else if (percentage < 80) {
    icon = '👍';
    message = 'Good Job!';
  }

  return (
    <div className="scoreboard glassmorphism">
      <div className="scoreboard-icon">{icon}</div>
      <h2>{message}</h2>
      <p>
        You scored <span className="score-highlight">{score}</span> out of <span className="score-highlight">{total}</span>
      </p>
      <button className="btn btn-primary" onClick={onRestart}>
        Take Quiz Again
      </button>
    </div>
  );
}
