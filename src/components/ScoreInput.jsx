import React from 'react';

const ScoreInput = ({ label, value, onChange, max = 5, notes, onNotesChange }) => {
  const score = value || 0;
  const percentage = (score / max) * 100;
  
  return (
    <div className="question-item">
      <div className="form-group">
        <label className="score-label" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
          {label}
        </label>
        <div className="score-container">
          <input
            type="range"
            min="0"
            max={max}
            value={score}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="score-slider"
            style={{
              background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${percentage}%, var(--gray-200) ${percentage}%, var(--gray-200) 100%)`
            }}
          />
          <input
            type="number"
            min="0"
            max={max}
            value={score}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 0;
              onChange(Math.min(Math.max(val, 0), max));
            }}
            className="score-input"
          />
          <span className="score-label" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            / {max}
          </span>
        </div>
        {score > 0 && (
          <div style={{ 
            marginTop: '0.5rem', 
            fontSize: '0.875rem', 
            color: 'var(--text-secondary)',
            fontStyle: 'italic'
          }}>
            {score === max ? '⭐ Pikët maksimale!' : `Vlerësuar: ${score} nga ${max} pikë`}
          </div>
        )}
      </div>
      {notes !== undefined && (
        <div className="form-group notes-field">
          <label>📝 Shënime:</label>
          <textarea
            value={notes || ''}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Shkruani shënime për këtë pyetje..."
            style={{ marginTop: '0.5rem' }}
          />
        </div>
      )}
    </div>
  );
};

export default ScoreInput;

