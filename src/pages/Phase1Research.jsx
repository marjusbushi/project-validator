import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData, saveProductData } from '../utils/storage';
import { calculateDecision } from '../utils/decisions';
import ScoreInput from '../components/ScoreInput';
import PhaseReport from '../components/PhaseReport';
import Navigation from '../components/Navigation';

const Phase1Research = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    meta: {
      researchDate: new Date().toISOString().split('T')[0],
      responsiblePerson: '',
      targetSegment: '',
      clientType: ''
    },
    scores: {
      problemFrequency: 0,
      problemPain: 0,
      alternativeSolutions: 0,
      marketSize: 0
    },
    notes: {
      problemFrequency: '',
      problemPain: '',
      alternativeSolutions: '',
      marketSize: ''
    },
    whatFailed: '',
    whatToFix: ''
  });

  useEffect(() => {
    const saved = getProductData();
    if (saved && saved.phase1) {
      setData(saved.phase1);
    }
  }, []);

  const updateScore = (key, value) => {
    setData(prev => ({
      ...prev,
      scores: { ...prev.scores, [key]: value }
    }));
  };

  const updateNotes = (key, value) => {
    setData(prev => ({
      ...prev,
      notes: { ...prev.notes, [key]: value }
    }));
  };

  const updateMeta = (key, value) => {
    setData(prev => ({
      ...prev,
      meta: { ...prev.meta, [key]: value }
    }));
  };

  const totalScore = Object.values(data.scores).reduce((sum, score) => sum + (score || 0), 0);
  const decision = calculateDecision(totalScore, 1);

  const handleSave = () => {
    const productData = getProductData();
    saveProductData({
      ...productData,
      phase1: {
        ...data,
        total: totalScore,
        decision
      }
    });
  };

  const handleNext = () => {
    handleSave();
    navigate('/phase2');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h1>🔍 FAZA 1 – RESEARCH</h1>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '1rem',
            border: '2px solid rgba(99, 102, 241, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: '1.7' }}>
              <strong>Qëllimi:</strong> Të identifikohet nëse problemi që zgjidh ideja është real, i shpeshtë, i rëndësishëm dhe me treg të mjaftueshëm.
            </p>
          </div>
        </div>

        <h2>📋 1.1 Meta</h2>
        <div className="form-group">
          <label>Data e Research:</label>
          <input
            type="date"
            value={data.meta.researchDate}
            onChange={(e) => updateMeta('researchDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Personi përgjegjës:</label>
          <input
            type="text"
            value={data.meta.responsiblePerson}
            onChange={(e) => updateMeta('responsiblePerson', e.target.value)}
            placeholder="Emri i personit..."
          />
        </div>
        <div className="form-group">
          <label>Segmenti i targetuar:</label>
          <input
            type="text"
            value={data.meta.targetSegment}
            onChange={(e) => updateMeta('targetSegment', e.target.value)}
            placeholder="p.sh. dyqane retail, restorante, agjenci marketingu..."
          />
        </div>
        <div className="form-group">
          <label>Tipi klientit:</label>
          <select
            value={data.meta.clientType}
            onChange={(e) => updateMeta('clientType', e.target.value)}
          >
            <option value="">Zgjidhni...</option>
            <option value="B2B">B2B</option>
            <option value="B2C">B2C</option>
            <option value="të dyja">Të dyja</option>
          </select>
        </div>

        <h2>📊 1.2 Pyetje / Vlerësime (Score 0–5)</h2>
        <ScoreInput
          label="1. Sa i shpeshtë është problemi?"
          value={data.scores.problemFrequency}
          onChange={(val) => updateScore('problemFrequency', val)}
          notes={data.notes.problemFrequency}
          onNotesChange={(val) => updateNotes('problemFrequency', val)}
          max={5}
        />
        <ScoreInput
          label="2. Sa i dhimbshëm është problemi (kosto kohe / parash / stresi)?"
          value={data.scores.problemPain}
          onChange={(val) => updateScore('problemPain', val)}
          notes={data.notes.problemPain}
          onNotesChange={(val) => updateNotes('problemPain', val)}
          max={5}
        />
        <ScoreInput
          label="3. A po përdorin klientët zgjidhje alternative (software, Excel, procedura manuale)?"
          value={data.scores.alternativeSolutions}
          onChange={(val) => updateScore('alternativeSolutions', val)}
          notes={data.notes.alternativeSolutions}
          onNotesChange={(val) => updateNotes('alternativeSolutions', val)}
          max={5}
        />
        <ScoreInput
          label="4. Sa i madh është tregu potencial (numri i klientëve që e kanë këtë problem)?"
          value={data.scores.marketSize}
          onChange={(val) => updateScore('marketSize', val)}
          notes={data.notes.marketSize}
          onNotesChange={(val) => updateNotes('marketSize', val)}
          max={5}
        />

        <h2>✅ 1.3 Pikë totale & Vendim</h2>
        <div className="total-score">
          <div>Total Research Score (0–20): <span className="total-score-value">{totalScore}</span></div>
          <div style={{ marginTop: '1rem' }}>
            <strong>Vendim automatik:</strong>
            <span className={`decision-badge ${decision === 'GO' ? 'decision-go' : decision === 'FIX' ? 'decision-fix' : 'decision-stop'}`}>
              {decision}
            </span>
          </div>
          <div style={{ 
            marginTop: '1rem', 
            fontSize: '1rem', 
            color: 'var(--text-secondary)',
            padding: '1rem',
            background: decision === 'GO' ? 'var(--success-light)' : decision === 'FIX' ? 'var(--warning-light)' : 'var(--danger-light)',
            borderRadius: 'var(--radius-lg)',
            border: `2px solid ${decision === 'GO' ? 'var(--success)' : decision === 'FIX' ? 'var(--warning)' : 'var(--danger)'}`
          }}>
            {decision === 'GO' && '✅ → Ideja kalon në Faza 2 – Validim'}
            {decision === 'FIX' && '⚠️ → Kërkohet research shtesë (më shumë intervista / analiza tregu)'}
            {decision === 'STOP' && '🛑 → Ideja nuk vazhdohet për momentin'}
          </div>
        </div>

        <h2>📝 1.4 Raport Faze 1 – Research</h2>
        <div className="form-group">
          <label>Çfarë nuk kaloi (pse)?</label>
          <textarea
            value={data.whatFailed}
            onChange={(e) => setData(prev => ({ ...prev, whatFailed: e.target.value }))}
            placeholder="Shkruani çfarë nuk kaloi dhe pse..."
          />
        </div>
        <div className="form-group">
          <label>Çfarë duhet rregulluar / hulumtuar më shumë?</label>
          <textarea
            value={data.whatToFix}
            onChange={(e) => setData(prev => ({ ...prev, whatToFix: e.target.value }))}
            placeholder="Shkruani çfarë duhet rregulluar..."
          />
        </div>

        <PhaseReport
          phaseNumber={1}
          totalScore={totalScore}
          decision={decision}
          whatFailed={data.whatFailed}
          whatToFix={data.whatToFix}
        />

        <Navigation
          currentPhase={1}
          onNext={handleNext}
          canProceed={true}
        />
      </div>
    </div>
  );
};

export default Phase1Research;

