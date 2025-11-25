import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData, saveProductData } from '../utils/storage';
import { calculateDecision } from '../utils/decisions';
import ScoreInput from '../components/ScoreInput';
import PhaseReport from '../components/PhaseReport';
import Navigation from '../components/Navigation';

const Phase4Marketing = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    meta: {
      marketingChannels: '',
      testBudget: '',
      testPeriod: '',
      landingPage: ''
    },
    kpis: {
      impressions: '',
      clicks: '',
      ctr: '',
      leads: '',
      conversionRate: '',
      costPerLead: '',
      organicLeads: ''
    },
    scores: {
      ctrAcceptable: 0,
      conversionRateGood: 0,
      cplWithinTarget: 0,
      organicInterest: 0
    },
    notes: {
      ctrAcceptable: '',
      conversionRateGood: '',
      cplWithinTarget: '',
      organicInterest: ''
    },
    whatFailed: '',
    whatToFix: ''
  });

  useEffect(() => {
    const saved = getProductData();
    if (saved && saved.phase4) {
      setData(saved.phase4);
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

  const updateKPI = (key, value) => {
    setData(prev => ({
      ...prev,
      kpis: { ...prev.kpis, [key]: value }
    }));
  };

  const totalScore = Object.values(data.scores).reduce((sum, score) => sum + (score || 0), 0);
  const decision = calculateDecision(totalScore, 4);

  const handleSave = () => {
    const productData = getProductData();
    saveProductData({
      ...productData,
      phase4: {
        ...data,
        total: totalScore,
        decision
      }
    });
  };

  const handleNext = () => {
    handleSave();
    navigate('/phase5');
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h1>📢 FAZA 4 – TEST-MARKETING</h1>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '1rem',
            border: '2px solid rgba(99, 102, 241, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: '1.7' }}>
              <strong>Qëllimi:</strong> Të testohet nëse mund të gjenerohet interes real nga tregu për këtë produkt me kosto të menaxhueshme për lead / klient.
            </p>
          </div>
        </div>

        <h2>📋 4.1 Meta</h2>
        <div className="form-group">
          <label>Kanalet e marketingut që u përdorën:</label>
          <input
            type="text"
            value={data.meta.marketingChannels}
            onChange={(e) => updateMeta('marketingChannels', e.target.value)}
            placeholder="Facebook, Instagram, LinkedIn, Google Ads, Email, Cold Outreach, etj."
          />
        </div>
        <div className="form-group">
          <label>Buxheti i testit:</label>
          <input
            type="text"
            value={data.meta.testBudget}
            onChange={(e) => updateMeta('testBudget', e.target.value)}
            placeholder="p.sh. 500 EUR"
          />
        </div>
        <div className="form-group">
          <label>Periudha e testimit:</label>
          <input
            type="text"
            value={data.meta.testPeriod}
            onChange={(e) => updateMeta('testPeriod', e.target.value)}
            placeholder="p.sh. 2 javë"
          />
        </div>
        <div className="form-group">
          <label>Landing page / ofertë:</label>
          <input
            type="text"
            value={data.meta.landingPage}
            onChange={(e) => updateMeta('landingPage', e.target.value)}
            placeholder="link, përshkrim"
          />
        </div>

        <h2>📈 4.2 KPI-t kryesore</h2>
        <div className="form-group">
          <label>Shikime (impressions):</label>
          <input
            type="text"
            value={data.kpis.impressions}
            onChange={(e) => updateKPI('impressions', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Klikime (clicks):</label>
          <input
            type="text"
            value={data.kpis.clicks}
            onChange={(e) => updateKPI('clicks', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>CTR (%):</label>
          <input
            type="text"
            value={data.kpis.ctr}
            onChange={(e) => updateKPI('ctr', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Leads (regjistrime / kërkesa demo / signups):</label>
          <input
            type="text"
            value={data.kpis.leads}
            onChange={(e) => updateKPI('leads', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Conversion Rate (leads/clicks %):</label>
          <input
            type="text"
            value={data.kpis.conversionRate}
            onChange={(e) => updateKPI('conversionRate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Cost per Lead (CPL):</label>
          <input
            type="text"
            value={data.kpis.costPerLead}
            onChange={(e) => updateKPI('costPerLead', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Leads organike (pa reklama):</label>
          <input
            type="text"
            value={data.kpis.organicLeads}
            onChange={(e) => updateKPI('organicLeads', e.target.value)}
          />
        </div>

        <h2>📊 4.3 Pyetje / Score (0–5)</h2>
        <ScoreInput
          label="1. CTR është në nivel të pranueshëm për industrinë time?"
          value={data.scores.ctrAcceptable}
          onChange={(val) => updateScore('ctrAcceptable', val)}
          notes={data.notes.ctrAcceptable}
          onNotesChange={(val) => updateNotes('ctrAcceptable', val)}
          max={5}
        />
        <ScoreInput
          label="2. Conversion rate nga klikim → lead është i mirë për këtë ofertë?"
          value={data.scores.conversionRateGood}
          onChange={(val) => updateScore('conversionRateGood', val)}
          notes={data.notes.conversionRateGood}
          onNotesChange={(val) => updateNotes('conversionRateGood', val)}
          max={5}
        />
        <ScoreInput
          label="3. CPL (kosto për lead) është brenda targetit tim financiar?"
          value={data.scores.cplWithinTarget}
          onChange={(val) => updateScore('cplWithinTarget', val)}
          notes={data.notes.cplWithinTarget}
          onNotesChange={(val) => updateNotes('cplWithinTarget', val)}
          max={5}
        />
        <ScoreInput
          label="4. Ka interes organik (pa reklama) nga kontakti personal, rrjete, referime?"
          value={data.scores.organicInterest}
          onChange={(val) => updateScore('organicInterest', val)}
          notes={data.notes.organicInterest}
          onNotesChange={(val) => updateNotes('organicInterest', val)}
          max={5}
        />

        <h2>✅ 4.4 Pikë totale & Vendim</h2>
        <div className="total-score">
          <div>Total Marketing Score (0–20): <span className="total-score-value">{totalScore}</span></div>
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
            {decision === 'GO' && '✅ → Kalon në Faza 5 – Shitje & GO/NO-GO Final'}
            {decision === 'FIX' && '⚠️ → Rishiko mesazhin, audiencën, kreativin, ofertën'}
            {decision === 'STOP' && '🛑 → S\'ka treg të qartë me këtë konfigurim marketingu'}
          </div>
        </div>

        <h2>📝 4.5 Raport Faze 4 – Marketing</h2>
        <div className="form-group">
          <label>Çfarë nuk kaloi?</label>
          <textarea
            value={data.whatFailed}
            onChange={(e) => setData(prev => ({ ...prev, whatFailed: e.target.value }))}
            placeholder="Shkruani çfarë nuk kaloi..."
          />
        </div>
        <div className="form-group">
          <label>Çfarë duhet rregulluar (kreativ, audiencë, ofertë, pozicionim)?</label>
          <textarea
            value={data.whatToFix}
            onChange={(e) => setData(prev => ({ ...prev, whatToFix: e.target.value }))}
            placeholder="Shkruani çfarë duhet rregulluar..."
          />
        </div>

        <PhaseReport
          phaseNumber={4}
          totalScore={totalScore}
          decision={decision}
          whatFailed={data.whatFailed}
          whatToFix={data.whatToFix}
        />

        <Navigation
          currentPhase={4}
          onNext={handleNext}
          canProceed={true}
        />
      </div>
    </div>
  );
};

export default Phase4Marketing;

