import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData, saveProductData } from '../utils/storage';
import { calculateDecision } from '../utils/decisions';
import ScoreInput from '../components/ScoreInput';
import PhaseReport from '../components/PhaseReport';
import Navigation from '../components/Navigation';

const Phase5Shitje = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    meta: {
      offersMade: '',
      offersAccepted: '',
      activeContracts: '',
      averagePrice: '',
      testSalesPeriod: ''
    },
    scores: {
      realPayments: 0, // 0-10
      cacManageable: 0, // 0-5
      retention: 0, // 0-5
      scalability: 0 // 0-5
    },
    notes: {
      realPayments: '',
      cacManageable: '',
      retention: '',
      scalability: ''
    },
    whatFailed: '',
    whatToFix: ''
  });

  useEffect(() => {
    const saved = getProductData();
    if (saved && saved.phase5) {
      setData(saved.phase5);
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

  // Faza 5 ka një pyetje me 0-10 dhe 3 me 0-5
  const totalScore = (data.scores.realPayments || 0) + 
                     (data.scores.cacManageable || 0) + 
                     (data.scores.retention || 0) + 
                     (data.scores.scalability || 0);
  const decision = calculateDecision(totalScore, 5);

  const handleSave = () => {
    const productData = getProductData();
    saveProductData({
      ...productData,
      phase5: {
        ...data,
        total: totalScore,
        decision
      }
    });
  };

  const handleNext = () => {
    handleSave();
    navigate('/final-report');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h1>💰 FAZA 5 – SHITJE & GO/NO-GO FINAL</h1>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '1rem',
            border: '2px solid rgba(99, 102, 241, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: '1.7' }}>
              <strong>Qëllimi:</strong> Të vendoset nëse produkti bëhet produkt zyrtar i kompanisë, mbetet në fazë testimi / pilot, apo ndalet si produkt.
            </p>
          </div>
        </div>

        <h2>📋 5.1 Meta</h2>
        <div className="form-group">
          <label>Numri i ofertave të bëra:</label>
          <input
            type="text"
            value={data.meta.offersMade}
            onChange={(e) => updateMeta('offersMade', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Numri i ofertave të pranuara:</label>
          <input
            type="text"
            value={data.meta.offersAccepted}
            onChange={(e) => updateMeta('offersAccepted', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Numri i kontratave / abonimeve aktive:</label>
          <input
            type="text"
            value={data.meta.activeContracts}
            onChange={(e) => updateMeta('activeContracts', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Çmimi mesatar për klient:</label>
          <input
            type="text"
            value={data.meta.averagePrice}
            onChange={(e) => updateMeta('averagePrice', e.target.value)}
            placeholder="p.sh. 100 EUR/muaj"
          />
        </div>
        <div className="form-group">
          <label>Periudha e test-shitjes:</label>
          <input
            type="text"
            value={data.meta.testSalesPeriod}
            onChange={(e) => updateMeta('testSalesPeriod', e.target.value)}
            placeholder="p.sh. 3 muaj"
          />
        </div>

        <h2>📊 5.2 Pyetje / Score (0–10 dhe 0–5)</h2>
        <ScoreInput
          label="1. Ka pagesa reale për produktin (jo vetëm premtime)?"
          value={data.scores.realPayments}
          onChange={(val) => updateScore('realPayments', val)}
          notes={data.notes.realPayments}
          onNotesChange={(val) => updateNotes('realPayments', val)}
          max={10}
        />
        <ScoreInput
          label="2. CAC (cost of acquisition) është i menaxhueshëm krahasuar me vlerën afatgjatë të klientit (LTV)?"
          value={data.scores.cacManageable}
          onChange={(val) => updateScore('cacManageable', val)}
          notes={data.notes.cacManageable}
          onNotesChange={(val) => updateNotes('cacManageable', val)}
          max={5}
        />
        <ScoreInput
          label="3. Klientët janë të kënaqur dhe vazhdojnë ta përdorin produktin (retention)?"
          value={data.scores.retention}
          onChange={(val) => updateScore('retention', val)}
          notes={data.notes.retention}
          onNotesChange={(val) => updateNotes('retention', val)}
          max={5}
        />
        <ScoreInput
          label="4. Produktit i shikohet potencial për shkallëzim (scalability) në më shumë klientë / tregje?"
          value={data.scores.scalability}
          onChange={(val) => updateScore('scalability', val)}
          notes={data.notes.scalability}
          onNotesChange={(val) => updateNotes('scalability', val)}
          max={5}
        />

        <h2>✅ 5.3 Pikë totale & Vendim Final</h2>
        <div className="total-score">
          <div>Total GO/NO-GO Score (0–25): <span className="total-score-value">{totalScore}</span></div>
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
            {decision === 'GO' && '✅ → Produkt zyrtar / investo më tej (zhvillim, marketing, ekip)'}
            {decision === 'FIX' && '⚠️ → Ka potencial, por duhen rregulluar disa pjesë (model çmimi, target, ofertë)'}
            {decision === 'STOP' && '🛑 → Mos investo më tej për momentin'}
          </div>
        </div>

        <h2>📝 5.4 Raport Faze 5 – Shitje & Vendim</h2>
        <div className="form-group">
          <label>Çfarë nuk kaloi?</label>
          <textarea
            value={data.whatFailed}
            onChange={(e) => setData(prev => ({ ...prev, whatFailed: e.target.value }))}
            placeholder="Shkruani çfarë nuk kaloi..."
          />
        </div>
        <div className="form-group">
          <label>Çfarë duhet rregulluar (çmim, target, ofertë, model biznesi, mënyra shitjesh)?</label>
          <textarea
            value={data.whatToFix}
            onChange={(e) => setData(prev => ({ ...prev, whatToFix: e.target.value }))}
            placeholder="Shkruani çfarë duhet rregulluar..."
          />
        </div>

        <PhaseReport
          phaseNumber={5}
          totalScore={totalScore}
          decision={decision}
          whatFailed={data.whatFailed}
          whatToFix={data.whatToFix}
        />

        <Navigation
          currentPhase={5}
          onNext={handleNext}
          canProceed={true}
        />
      </div>
    </div>
  );
};

export default Phase5Shitje;

