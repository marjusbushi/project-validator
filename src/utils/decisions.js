export const calculateDecision = (totalScore, phaseNumber) => {
  if (phaseNumber === 5) {
    // Faza 5: 18-25 GO, 12-17 FIX, 0-11 STOP
    if (totalScore >= 18) return 'GO';
    if (totalScore >= 12) return 'FIX';
    return 'STOP';
  } else {
    // Faza 1-4: 15-20 GO, 10-14 FIX, 0-9 STOP
    if (totalScore >= 15) return 'GO';
    if (totalScore >= 10) return 'FIX';
    return 'STOP';
  }
};

export const getDecisionColor = (decision) => {
  switch (decision) {
    case 'GO':
      return '#27ae60';
    case 'FIX':
      return '#f39c12';
    case 'STOP':
      return '#e74c3c';
    default:
      return '#95a5a6';
  }
};

export const getDecisionClass = (decision) => {
  switch (decision) {
    case 'GO':
      return 'decision-go';
    case 'FIX':
      return 'decision-fix';
    case 'STOP':
      return 'decision-stop';
    default:
      return '';
  }
};



