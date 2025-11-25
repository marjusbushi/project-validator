import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData } from '../utils/storage';
import { getDecisionClass } from '../utils/decisions';

const FinalReport = () => {
  const navigate = useNavigate();
  const [productData, setProductData] = useState(null);

  useEffect(() => {
    const data = getProductData();
    setProductData(data);
  }, []);

  if (!productData) {
    return (
      <div className="container">
        <div className="card">
          <p>Nuk ka të dhëna për të shfaqur. Ju lutem filloni nga fillimi.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Kthehu në Fillim
          </button>
        </div>
      </div>
    );
  }

  const phases = [
    { key: 'phase1', name: 'Faza 1: Research', number: 1 },
    { key: 'phase2', name: 'Faza 2: Validim Klientësh', number: 2 },
    { key: 'phase3', name: 'Faza 3: Zhvillim MVP', number: 3 },
    { key: 'phase4', name: 'Faza 4: Test-Marketing', number: 4 },
    { key: 'phase5', name: 'Faza 5: Shitje & GO/NO-GO', number: 5 }
  ];

  const getPhaseSummary = (phaseKey) => {
    const phase = productData[phaseKey];
    if (!phase) return null;
    return {
      decision: phase.decision || 'N/A',
      total: phase.total || 0,
      whatFailed: phase.whatFailed || '',
      whatToFix: phase.whatToFix || ''
    };
  };

  const allPhases = phases.map(p => ({
    ...p,
    summary: getPhaseSummary(p.key)
  }));

  const passedPhases = allPhases.filter(p => p.summary && p.summary.decision === 'GO');
  const fixPhases = allPhases.filter(p => p.summary && p.summary.decision === 'FIX');
  const stopPhases = allPhases.filter(p => p.summary && p.summary.decision === 'STOP');

  const finalDecision = productData.phase5?.decision || 'N/A';
  const productPassed = finalDecision === 'GO';

  const getMainWeaknessPhase = () => {
    if (stopPhases.length > 0) {
      return stopPhases[0].name;
    }
    if (fixPhases.length > 0) {
      return fixPhases[0].name;
    }
    return 'Nuk ka dobësi të dukshme';
  };

  const getRecommendations = () => {
    const recommendations = [];
    allPhases.forEach(phase => {
      if (phase.summary && phase.summary.whatToFix) {
        recommendations.push({
          phase: phase.name,
          fix: phase.summary.whatToFix
        });
      }
    });
    return recommendations;
  };

  const recommendations = getRecommendations();

  return (
    <div className="container">
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1>📊 RAPORT FINAL – Përmbledhje e të Gjitha Fazave</h1>
        </div>
        
        <div style={{ 
          marginBottom: '2rem', 
          padding: '1.5rem', 
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
          borderRadius: 'var(--radius-xl)',
          border: '2px solid rgba(99, 102, 241, 0.2)'
        }}>
          <h3 style={{ marginTop: 0 }}>ℹ️ Informacione Produkti</h3>
          <p><strong>ID:</strong> {productData.productId || 'N/A'}</p>
          <p><strong>Emër:</strong> {productData.productName || 'N/A'}</p>
          <p><strong>Data e nisjes:</strong> {productData.startDate || 'N/A'}</p>
          <p><strong>Owner:</strong> {productData.owner || 'N/A'}</p>
          <p><strong>Segment:</strong> {productData.segment || 'N/A'}</p>
          <p><strong>Tipi:</strong> {productData.type || 'N/A'}</p>
        </div>

        <h2>📋 Përmbledhje e Fazave</h2>
        
        {allPhases.map(phase => {
          if (!phase.summary) return null;
          const decisionClass = getDecisionClass(phase.summary.decision);
          return (
            <div key={phase.key} className={`phase-summary ${phase.summary.decision?.toLowerCase()}`}>
              <h3>{phase.name}</h3>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Vendim:</strong>{' '}
                <span className={`decision-badge ${decisionClass}`}>
                  {phase.summary.decision}
                </span>
                {' '}
                <strong>Score:</strong> {phase.summary.total}
              </div>
              {phase.summary.whatFailed && (
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Çfarë nuk kaloi:</strong>
                  <p style={{ marginTop: '0.25rem', color: '#666' }}>{phase.summary.whatFailed}</p>
                </div>
              )}
              {phase.summary.whatToFix && (
                <div>
                  <strong>Çfarë duhet rregulluar:</strong>
                  <p style={{ marginTop: '0.25rem', color: '#666' }}>{phase.summary.whatToFix}</p>
                </div>
              )}
            </div>
          );
        })}

        <div className="conclusion">
          <h2>🎯 Konkluzion</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>❓ A kaloi produkti?</h3>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
              {productPassed ? (
                <span style={{ color: '#27ae60' }}>PO - Produkti ka kaluar të gjitha fazat me GO</span>
              ) : (
                <span style={{ color: '#e74c3c' }}>JO - Produkti nuk ka kaluar të gjitha fazat</span>
              )}
            </p>
            <p><strong>Vendimi Final (Faza 5):</strong> {finalDecision}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3>🔍 Në cilën fazë është dobësia kryesore?</h3>
            <p>{getMainWeaknessPhase()}</p>
            {stopPhases.length > 0 && (
              <div style={{ marginTop: '0.5rem' }}>
                <strong>Fazat me STOP:</strong>
                <ul>
                  {stopPhases.map(p => (
                    <li key={p.key}>{p.name}</li>
                  ))}
                </ul>
              </div>
            )}
            {fixPhases.length > 0 && (
              <div style={{ marginTop: '0.5rem' }}>
                <strong>Fazat me FIX:</strong>
                <ul>
                  {fixPhases.map(p => (
                    <li key={p.key}>{p.name}</li>
                  ))}
                </ul>
              </div>
            )}
            {passedPhases.length > 0 && (
              <div style={{ marginTop: '0.5rem' }}>
                <strong>Fazat me GO:</strong>
                <ul>
                  {passedPhases.map(p => (
                    <li key={p.key}>{p.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <h3>💡 Çfarë rekomandon të rregullohet për versionin e ardhshëm?</h3>
            {recommendations.length > 0 ? (
              <ul>
                {recommendations.map((rec, idx) => (
                  <li key={idx} style={{ marginBottom: '1rem' }}>
                    <strong>{rec.phase}:</strong>
                    <p style={{ marginTop: '0.25rem', color: '#666' }}>{rec.fix}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: '#666' }}>Nuk ka rekomandime të regjistruara.</p>
            )}
          </div>
        </div>

        <div className="btn-group" style={{ marginTop: '2rem' }}>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/post-mortem')}
          >
            Plotëso Post-Mortem
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              const dataStr = JSON.stringify(productData, null, 2);
              const dataBlob = new Blob([dataStr], { type: 'application/json' });
              const url = URL.createObjectURL(dataBlob);
              const link = document.createElement('a');
              link.href = url;
              link.download = `product-validation-${productData.productId || 'report'}.json`;
              link.click();
            }}
          >
            Eksporto si JSON
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/')}
          >
            Filloni Produkt të Ri
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinalReport;

