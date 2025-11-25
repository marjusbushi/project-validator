import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProductData, saveProductData } from '../utils/storage';

const PostMortem = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    realResults: {
      launchDate: '',
      durationMonths: '',
      totalClients: '',
      arpuMRR: '',
      mainFailureReason: ''
    },
    phaseComparison: {
      phase1: {
        originalScore: '',
        wasAccurate: '',
        comment: ''
      },
      phase2: {
        originalScore: '',
        honestFeedback: ''
      },
      phase3: {
        wasSimple: ''
      },
      phase4: {
        rightAudience: ''
      },
      phase5: {
        wrongPricing: ''
      }
    },
    conclusion: {
      mainProblemPhase: '',
      whatWouldDoDifferently: ''
    }
  });

  useEffect(() => {
    const saved = getProductData();
    if (saved && saved.postMortem) {
      setData(saved.postMortem);
    }
  }, []);

  const updateRealResults = (key, value) => {
    setData(prev => ({
      ...prev,
      realResults: { ...prev.realResults, [key]: value }
    }));
  };

  const updatePhaseComparison = (phase, key, value) => {
    setData(prev => ({
      ...prev,
      phaseComparison: {
        ...prev.phaseComparison,
        [phase]: {
          ...prev.phaseComparison[phase],
          [key]: value
        }
      }
    }));
  };

  const updateConclusion = (key, value) => {
    setData(prev => ({
      ...prev,
      conclusion: { ...prev.conclusion, [key]: value }
    }));
  };

  const handleSave = () => {
    const productData = getProductData();
    saveProductData({
      ...productData,
      postMortem: data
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
          <h1>🔬 POST-MORTEM – Analiza pse nuk funksionoi</h1>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '1rem',
            border: '2px solid rgba(239, 68, 68, 0.2)'
          }}>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: '1.7' }}>
              <strong>Shënim:</strong> Ky seksion plotësohet vetëm nëse ideja ka kaluar disa faza (madje edhe GO final), por në treg nuk funksionoi ose performoi keq.
            </p>
          </div>
        </div>

        <h2>📈 6.1 Rezultati real në treg</h2>
        <div className="form-group">
          <label>Data e lançimit:</label>
          <input
            type="date"
            value={data.realResults.launchDate}
            onChange={(e) => updateRealResults('launchDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Kohëzgjatja live (muaj):</label>
          <input
            type="text"
            value={data.realResults.durationMonths}
            onChange={(e) => updateRealResults('durationMonths', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Nr. total klientësh:</label>
          <input
            type="text"
            value={data.realResults.totalClients}
            onChange={(e) => updateRealResults('totalClients', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>ARPU / MRR mesatar:</label>
          <input
            type="text"
            value={data.realResults.arpuMRR}
            onChange={(e) => updateRealResults('arpuMRR', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Arsye kryesore të dështimit sipas klientëve:</label>
          <textarea
            value={data.realResults.mainFailureReason}
            onChange={(e) => updateRealResults('mainFailureReason', e.target.value)}
            placeholder="Shkruani arsyet kryesore..."
          />
        </div>

        <h2>🔍 6.2 Krahasimi me fazat (ku ishte optimizmi i gabuar?)</h2>
        
        <h3>🔍 FAZA 1 – Research</h3>
        <div className="form-group">
          <label>Pikët fillestare:</label>
          <input
            type="text"
            value={data.phaseComparison.phase1.originalScore}
            onChange={(e) => updatePhaseComparison('phase1', 'originalScore', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Në retrospektivë, a ishin të sakta?</label>
          <select
            value={data.phaseComparison.phase1.wasAccurate}
            onChange={(e) => updatePhaseComparison('phase1', 'wasAccurate', e.target.value)}
          >
            <option value="">Zgjidhni...</option>
            <option value="Po">Po</option>
            <option value="Jo">Jo</option>
          </select>
        </div>
        <div className="form-group">
          <label>Koment:</label>
          <textarea
            value={data.phaseComparison.phase1.comment}
            onChange={(e) => updatePhaseComparison('phase1', 'comment', e.target.value)}
            placeholder="Shkruani koment..."
          />
        </div>

        <h3>💬 FAZA 2 – Validim</h3>
        <div className="form-group">
          <label>Pikët fillestare:</label>
          <input
            type="text"
            value={data.phaseComparison.phase2.originalScore}
            onChange={(e) => updatePhaseComparison('phase2', 'originalScore', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>A morëm feedback të sinqertë apo njerëzit "na kursyen" dhe nuk na thanë të vërtetën?</label>
          <textarea
            value={data.phaseComparison.phase2.honestFeedback}
            onChange={(e) => updatePhaseComparison('phase2', 'honestFeedback', e.target.value)}
            placeholder="Shkruani përgjigjen..."
          />
        </div>

        <h3>⚙️ FAZA 3 – MVP</h3>
        <div className="form-group">
          <label>A ishte produkti vërtet i thjeshtë dhe i qartë për klientin?</label>
          <textarea
            value={data.phaseComparison.phase3.wasSimple}
            onChange={(e) => updatePhaseComparison('phase3', 'wasSimple', e.target.value)}
            placeholder="Shkruani përgjigjen..."
          />
        </div>

        <h3>📢 FAZA 4 – Marketing</h3>
        <div className="form-group">
          <label>A targetuam audiencën e duhur?</label>
          <textarea
            value={data.phaseComparison.phase4.rightAudience}
            onChange={(e) => updatePhaseComparison('phase4', 'rightAudience', e.target.value)}
            placeholder="Shkruani përgjigjen..."
          />
        </div>

        <h3>💰 FAZA 5 – Shitje</h3>
        <div className="form-group">
          <label>A ishte modeli i çmimit i gabuar?</label>
          <textarea
            value={data.phaseComparison.phase5.wrongPricing}
            onChange={(e) => updatePhaseComparison('phase5', 'wrongPricing', e.target.value)}
            placeholder="Shkruani përgjigjen..."
          />
        </div>

        <h2>💭 6.3 Konkluzion personal</h2>
        <div className="form-group">
          <label>Faza kryesore ku ka qenë problemi sipas meje:</label>
          <select
            value={data.conclusion.mainProblemPhase}
            onChange={(e) => updateConclusion('mainProblemPhase', e.target.value)}
          >
            <option value="">Zgjidhni...</option>
            <option value="Research">Research</option>
            <option value="Validim">Validim</option>
            <option value="MVP">MVP</option>
            <option value="Marketing">Marketing</option>
            <option value="Shitje">Shitje</option>
          </select>
        </div>
        <div className="form-group">
          <label>Çfarë do bëja ndryshe herën tjetër:</label>
          <textarea
            value={data.conclusion.whatWouldDoDifferently}
            onChange={(e) => updateConclusion('whatWouldDoDifferently', e.target.value)}
            placeholder="Shkruani çfarë do bënit ndryshe..."
          />
        </div>

        <div className="btn-group">
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/final-report')}
          >
            ← Kthehu te Raporti Final
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
          >
            Ruaj dhe Shiko Raportin Final →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostMortem;

