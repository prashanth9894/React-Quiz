import React from 'react';

export default function QuestionCard({ question, selectedOption, onSelectOption }) {
  return (
    <div className="question-card">
      <h3 className="question-text">{question.text}</h3>
      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${selectedOption === option ? 'selected' : ''}`}
            onClick={() => onSelectOption(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
