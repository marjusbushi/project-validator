import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navigation = ({ currentPhase, onPrevious, onNext, canProceed = true }) => {
  const navigate = useNavigate();

  const handlePrevious = () => {
    if (onPrevious) {
      onPrevious();
    } else if (currentPhase > 1) {
      navigate(`/phase${currentPhase - 1}`);
    }
  };

  const handleNext = () => {
    if (onNext) {
      onNext();
    } else if (currentPhase < 5) {
      navigate(`/phase${currentPhase + 1}`);
    } else if (currentPhase === 5) {
      navigate('/final-report');
    }
  };

  return (
    <div className="navigation">
      <button
        className="btn btn-secondary"
        onClick={handlePrevious}
        disabled={currentPhase === 1}
      >
        ← Mëparshme
      </button>
      {canProceed && (
        <button
          className="btn btn-primary"
          onClick={handleNext}
        >
          {currentPhase === 5 ? 'Shiko Raportin Final →' : `Vazhdo te Faza ${currentPhase + 1} →`}
        </button>
      )}
    </div>
  );
};

export default Navigation;



