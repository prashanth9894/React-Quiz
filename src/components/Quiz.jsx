import React, { useState } from 'react';
import QuestionCard from './QuestionCard';
import ScoreBoard from './ScoreBoard';
import { questions } from '../data/questions';

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Dynamic score computation based on lifted state synchronization
  const currentScore = questions.reduce((score, q) => {
    if (answers[q.id] === q.correctAnswer) return score + 1;
    return score;
  }, 0);

  const handleSelectOption = (option) => {
    // Lift state up: Updating the parent's answers dictionary
    setAnswers(prev => ({
      ...prev,
      [questions[currentIndex].id]: option
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setIsFinished(false);
  };

  return (
    <div className="quiz-container">
      {!isFinished ? (
        <div className="quiz-card glassmorphism">
          <div className="quiz-header">
            <h2>React Knowledge Quiz</h2>
            <div className="score-live">Live Score: {currentScore} / {questions.length}</div>
          </div>
          
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(currentIndex / questions.length) * 100}%` }}
            ></div>
          </div>

          <QuestionCard
            question={questions[currentIndex]}
            selectedOption={answers[questions[currentIndex].id]}
            onSelectOption={handleSelectOption}
          />
          
          <div className="quiz-footer">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <button 
              className="btn btn-primary"
              onClick={handleNext} 
              disabled={!answers[questions[currentIndex].id]}
            >
              {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      ) : (
        <ScoreBoard 
          score={currentScore} 
          total={questions.length} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  );
}
