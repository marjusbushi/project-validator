import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData, saveProductData } from '../utils/storage';
import { calculateDecision } from '../utils/decisions';
import ScoreInput from '../components/ScoreInput';
import PhaseReport from '../components/PhaseReport';
import Navigation from '../components/Navigation';

const Phase3MVP = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    meta: {
      startDate: new Date().toISOString().split('T')[0],
      plannedEndDate: '',
      techStack: '',
      team: ''
    },
    mvpFeatures: {
      feature1: '',
      feature2: '',
      feature3: ''
    },
    scores: {
      solvesProblem: 0,
      stability: 0,
      easeOfUse: 0,
      adoptionReady: 0
    },
    notes: {
      solvesProblem: '',
      stability: '',
      easeOfUse: '',
      adoptionReady: ''
    },
    whatFailed: '',
    whatToFix: ''
  });

  useEffect(() => {
    const saved = getProductData();
    if (saved && saved.phase3) {
      setData(saved.phase3);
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

  const updateFeature = (key, value) => {
    setData(prev => ({
      ...prev,
      mvpFeatures: { ...prev.mvpFeatures, [key]: value }
    }));
  };

  const totalScore = Object.values(data.scores).reduce((sum, score) => sum + (score || 0), 0);
  const decision = calculateDecision(totalScore, 3);

  const handleSave = () => {
    const productData = getProductData();
    saveProductData({
      ...productData,
      phase3: {
        ...data,
        total: totalScore,
        decision
      }
    });
  };

  const handleNext = () => {
    handleSave();
    navigate('/phase4');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h1>⚙️ FAZA 3 – ZHVILLIM-MVP</h1>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '1rem',
            border: '2px solid rgba(99, 102, 241, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: '1.7' }}>
              <strong>Qëllimi:</strong> Të ndërtohet versioni minimal i produktit (MVP) që zgjidh problemin bazë, është i përdorshëm nga klienti, dhe mund të testohet realisht në treg.
            </p>
          </div>
        </div>

        <h2>📋 3.1 Meta</h2>
        <div className="form-group">
          <label>Data start MVP:</label>
          <input
            type="date"
            value={data.meta.startDate}
            onChange={(e) => updateMeta('startDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Data e planifikuar e përfundimit:</label>
          <input
            type="date"
            value={data.meta.plannedEndDate}
            onChange={(e) => updateMeta('plannedEndDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Stack teknologjik:</label>
          <input
            type="text"
            value={data.meta.techStack}
            onChange={(e) => updateMeta('techStack', e.target.value)}
            placeholder="backend, frontend, mobile, database, etj."
          />
        </div>
        <div className="form-group">
          <label>Ekipi:</label>
          <input
            type="text"
            value={data.meta.team}
            onChange={(e) => updateMeta('team', e.target.value)}
            placeholder="Listoni anëtarët e ekipit..."
          />
        </div>

        <h2>🎯 3.2 Definimi i MVP</h2>
        <div className="form-group">
          <label>3 funksionet kryesore që duhet të ketë MVP-ja:</label>
          <input
            type="text"
            value={data.mvpFeatures.feature1}
            onChange={(e) => updateFeature('feature1', e.target.value)}
            placeholder="Funksioni 1..."
            style={{ marginBottom: '0.5rem' }}
          />
          <input
            type="text"
            value={data.mvpFeatures.feature2}
            onChange={(e) => updateFeature('feature2', e.target.value)}
            placeholder="Funksioni 2..."
            style={{ marginBottom: '0.5rem' }}
          />
          <input
            type="text"
            value={data.mvpFeatures.feature3}
            onChange={(e) => updateFeature('feature3', e.target.value)}
            placeholder="Funksioni 3..."
          />
        </div>

        <h2>📊 3.3 Pyetje / Score (0–5)</h2>
        <ScoreInput
          label="1. A e zgjidh MVP-ja problemin minimal (jo perfekt, por realisht i dobishëm)?"
          value={data.scores.solvesProblem}
          onChange={(val) => updateScore('solvesProblem', val)}
          notes={data.notes.solvesProblem}
          onNotesChange={(val) => updateNotes('solvesProblem', val)}
          max={5}
        />
        <ScoreInput
          label="2. Sa stabile është (ka apo jo bug-critical që e bëjnë të papërdorshëm)?"
          value={data.scores.stability}
          onChange={(val) => updateScore('stability', val)}
          notes={data.notes.stability}
          onNotesChange={(val) => updateNotes('stability', val)}
          max={5}
        />
        <ScoreInput
          label="3. Sa e lehtë është përdorimi (UX / UI) për klientin jo-teknik?"
          value={data.scores.easeOfUse}
          onChange={(val) => updateScore('easeOfUse', val)}
          notes={data.notes.easeOfUse}
          onNotesChange={(val) => updateNotes('easeOfUse', val)}
          max={5}
        />
        <ScoreInput
          label="4. A mund të adoptohet shpejt nga 3–5 klientët pilot brenda pak ditësh?"
          value={data.scores.adoptionReady}
          onChange={(val) => updateScore('adoptionReady', val)}
          notes={data.notes.adoptionReady}
          onNotesChange={(val) => updateNotes('adoptionReady', val)}
          max={5}
        />

        <h2>✅ 3.4 Pikë totale & Vendim</h2>
        <div className="total-score">
          <div>Total MVP Score (0–20): <span className="total-score-value">{totalScore}</span></div>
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
            {decision === 'GO' && '✅ → Kalon në Faza 4 – Test-Marketing'}
            {decision === 'FIX' && '⚠️ → Kërkohen përmirësime (bugfix, UX, funksione kyçe) para marketingut'}
            {decision === 'STOP' && '🛑 → MVP nuk është i gatshëm për treg'}
          </div>
        </div>

        <h2>📝 3.5 Raport Faze 3 – MVP</h2>
        <div className="form-group">
          <label>Çfarë nuk kaloi?</label>
          <textarea
            value={data.whatFailed}
            onChange={(e) => setData(prev => ({ ...prev, whatFailed: e.target.value }))}
            placeholder="Shkruani çfarë nuk kaloi..."
          />
        </div>
        <div className="form-group">
          <label>Çfarë duhet rregulluar (teknikisht, në UX, në funksionalitet)?</label>
          <textarea
            value={data.whatToFix}
            onChange={(e) => setData(prev => ({ ...prev, whatToFix: e.target.value }))}
            placeholder="Shkruani çfarë duhet rregulluar..."
          />
        </div>

        <PhaseReport
          phaseNumber={3}
          totalScore={totalScore}
          decision={decision}
          whatFailed={data.whatFailed}
          whatToFix={data.whatToFix}
        />

        <Navigation
          currentPhase={3}
          onNext={handleNext}
          canProceed={true}
        />
      </div>
    </div>
  );
};

export default Phase3MVP;

