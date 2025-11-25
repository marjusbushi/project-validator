import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData, saveProductData } from '../utils/storage';
import { calculateDecision } from '../utils/decisions';
import ScoreInput from '../components/ScoreInput';
import PhaseReport from '../components/PhaseReport';
import Navigation from '../components/Navigation';

const Phase2Validim = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    meta: {
      clientsInterviewed: '',
      segmentsIncluded: '',
      contactForm: ''
    },
    metrics: {
      totalInterviewed: '',
      willingToTest: '',
      willingToPay: '',
      priceRange: ''
    },
    scores: {
      clientsAcceptProblem: 0,
      urgency: 0,
      willingToTest: 0,
      paymentInterest: 0
    },
    notes: {
      clientsAcceptProblem: '',
      urgency: '',
      willingToTest: '',
      paymentInterest: ''
    },
    whatFailed: '',
    whatToFix: ''
  });

  useEffect(() => {
    const saved = getProductData();
    if (saved && saved.phase2) {
      setData(saved.phase2);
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

  const updateMetrics = (key, value) => {
    setData(prev => ({
      ...prev,
      metrics: { ...prev.metrics, [key]: value }
    }));
  };

  const totalScore = Object.values(data.scores).reduce((sum, score) => sum + (score || 0), 0);
  const decision = calculateDecision(totalScore, 2);

  const handleSave = () => {
    const productData = getProductData();
    saveProductData({
      ...productData,
      phase2: {
        ...data,
        total: totalScore,
        decision
      }
    });
  };

  const handleNext = () => {
    handleSave();
    navigate('/phase3');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h1>💬 FAZA 2 – VALIDIM KLIENTËSH</h1>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '1rem',
            border: '2px solid rgba(99, 102, 241, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: '1.7' }}>
              <strong>Qëllimi:</strong> Të vërtetohet që klientët realë e njohin problemin, e pranojnë si problem, kanë interes të qartë për zgjidhje, dhe janë të gatshëm të testojnë / potencialisht të paguajnë.
            </p>
          </div>
        </div>

        <h2>📋 2.1 Meta</h2>
        <div className="form-group">
          <label>Numri i klientëve të intervistuar:</label>
          <input
            type="text"
            value={data.meta.clientsInterviewed}
            onChange={(e) => updateMeta('clientsInterviewed', e.target.value)}
            placeholder="target minimal: ≥ 10"
          />
        </div>
        <div className="form-group">
          <label>Segmentet e përfshira:</label>
          <input
            type="text"
            value={data.meta.segmentsIncluded}
            onChange={(e) => updateMeta('segmentsIncluded', e.target.value)}
            placeholder="Listoni segmentet..."
          />
        </div>
        <div className="form-group">
          <label>Forma e kontaktit:</label>
          <input
            type="text"
            value={data.meta.contactForm}
            onChange={(e) => updateMeta('contactForm', e.target.value)}
            placeholder="telefon, Zoom, vizitë fizike, email, survey online"
          />
        </div>

        <h2>📊 2.2 Pyetje kryesore (jehonë nga klientët, Score 0–5)</h2>
        <ScoreInput
          label="1. Klientët e pranojnë që e kanë këtë problem?"
          value={data.scores.clientsAcceptProblem}
          onChange={(val) => updateScore('clientsAcceptProblem', val)}
          notes={data.notes.clientsAcceptProblem}
          onNotesChange={(val) => updateNotes('clientsAcceptProblem', val)}
          max={5}
        />
        <ScoreInput
          label="2. Sa urgjent e konsiderojnë klientët këtë problem (prioritet në biznes)?"
          value={data.scores.urgency}
          onChange={(val) => updateScore('urgency', val)}
          notes={data.notes.urgency}
          onNotesChange={(val) => updateNotes('urgency', val)}
          max={5}
        />
        <ScoreInput
          label="3. Sa të gatshëm janë klientët të testojnë një version beta / demo?"
          value={data.scores.willingToTest}
          onChange={(val) => updateScore('willingToTest', val)}
          notes={data.notes.willingToTest}
          onNotesChange={(val) => updateNotes('willingToTest', val)}
          max={5}
        />
        <ScoreInput
          label="4. A kanë shprehur interes të qartë për pagesë (jo vetëm 'shumë bukur si ide')?"
          value={data.scores.paymentInterest}
          onChange={(val) => updateScore('paymentInterest', val)}
          notes={data.notes.paymentInterest}
          onNotesChange={(val) => updateNotes('paymentInterest', val)}
          max={5}
        />

        <h2>📈 2.3 Metrika minimale (jo vetëm opinion)</h2>
        <div className="form-group">
          <label>Klientë të intervistuar gjithsej:</label>
          <input
            type="text"
            value={data.metrics.totalInterviewed}
            onChange={(e) => updateMetrics('totalInterviewed', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Klientë që thanë "Po, do e testoj":</label>
          <input
            type="text"
            value={data.metrics.willingToTest}
            onChange={(e) => updateMetrics('willingToTest', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Klientë që thanë "Do paguaja për këtë":</label>
          <input
            type="text"
            value={data.metrics.willingToPay}
            onChange={(e) => updateMetrics('willingToPay', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Çfarë çmimi orientues pranuan (range):</label>
          <input
            type="text"
            value={data.metrics.priceRange}
            onChange={(e) => updateMetrics('priceRange', e.target.value)}
            placeholder="p.sh. 50-100 EUR/muaj"
          />
        </div>

        <h2>✅ 2.4 Pikë totale & Vendim</h2>
        <div className="total-score">
          <div>Total Validim Score (0–20): <span className="total-score-value">{totalScore}</span></div>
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
            {decision === 'GO' && '✅ → Kalon në Faza 3 – Zhvillim MVP'}
            {decision === 'FIX' && '⚠️ → Rishikim i segmentit / pitch-it / vlerës së ofruar'}
            {decision === 'STOP' && '🛑 → Nuk ka validim të mjaftueshëm nga klientët'}
          </div>
        </div>

        <h2>📝 2.5 Raport Faze 2 – Validim</h2>
        <div className="form-group">
          <label>Çfarë nuk kaloi?</label>
          <textarea
            value={data.whatFailed}
            onChange={(e) => setData(prev => ({ ...prev, whatFailed: e.target.value }))}
            placeholder="Shkruani çfarë nuk kaloi..."
          />
        </div>
        <div className="form-group">
          <label>Çfarë duhet rregulluar (segment, mesazh, çmim, problem, target)?</label>
          <textarea
            value={data.whatToFix}
            onChange={(e) => setData(prev => ({ ...prev, whatToFix: e.target.value }))}
            placeholder="Shkruani çfarë duhet rregulluar..."
          />
        </div>

        <PhaseReport
          phaseNumber={2}
          totalScore={totalScore}
          decision={decision}
          whatFailed={data.whatFailed}
          whatToFix={data.whatToFix}
        />

        <Navigation
          currentPhase={2}
          onNext={handleNext}
          canProceed={true}
        />
      </div>
    </div>
  );
};

export default Phase2Validim;

