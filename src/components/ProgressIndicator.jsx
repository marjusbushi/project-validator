import React from 'react';
import { useLocation } from 'react-router-dom';

const ProgressIndicator = () => {
  const location = useLocation();
  
  const phases = [
    { number: 1, path: '/phase1', label: 'Research', short: 'F1' },
    { number: 2, path: '/phase2', label: 'Validim', short: 'F2' },
    { number: 3, path: '/phase3', label: 'MVP', short: 'F3' },
    { number: 4, path: '/phase4', label: 'Marketing', short: 'F4' },
    { number: 5, path: '/phase5', label: 'Shitje', short: 'F5' },
  ];

  const getCurrentPhase = () => {
    if (location.pathname === '/') return 0;
    if (location.pathname.includes('phase1')) return 1;
    if (location.pathname.includes('phase2')) return 2;
    if (location.pathname.includes('phase3')) return 3;
    if (location.pathname.includes('phase4')) return 4;
    if (location.pathname.includes('phase5')) return 5;
    if (location.pathname.includes('final-report')) return 6;
    if (location.pathname.includes('post-mortem')) return 7;
    return 0;
  };

  const currentPhase = getCurrentPhase();
  const progressPercentage = currentPhase > 0 ? ((currentPhase - 1) / 5) * 100 : 0;

  return (
    <div className="progress-container">
      <div className="progress-steps">
        <div className="progress-line" style={{ width: `${progressPercentage}%` }}></div>
        {phases.map((phase) => {
          const isActive = currentPhase === phase.number;
          const isCompleted = currentPhase > phase.number;
          
          return (
            <div
              key={phase.number}
              className={`progress-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            >
              <div className="progress-step-circle">
                {isCompleted ? '✓' : phase.number}
              </div>
              <div className="progress-step-label">{phase.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;



