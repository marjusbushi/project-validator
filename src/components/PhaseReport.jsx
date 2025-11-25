import React from 'react';
import { getDecisionClass } from '../utils/decisions';

const PhaseReport = ({ phaseNumber, totalScore, decision, whatFailed, whatToFix }) => {
  const decisionClass = getDecisionClass(decision);

  return (
    <div className="phase-report">
      <h3>Raport Faza {phaseNumber}</h3>
      <div className="total-score">
        <div>Total Score: <span className="total-score-value">{totalScore}</span></div>
      </div>
      <div>
        <strong>Vendim:</strong>
        <span className={`decision-badge ${decisionClass}`}>{decision}</span>
      </div>
      <div className="form-group">
        <label>Çfarë nuk kaloi?</label>
        <textarea
          value={whatFailed || ''}
          readOnly
          style={{ background: '#fff' }}
        />
      </div>
      <div className="form-group">
        <label>Çfarë duhet rregulluar?</label>
        <textarea
          value={whatToFix || ''}
          readOnly
          style={{ background: '#fff' }}
        />
      </div>
    </div>
  );
};

export default PhaseReport;



