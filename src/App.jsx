import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Phase1Research from './pages/Phase1Research';
import Phase2Validim from './pages/Phase2Validim';
import Phase3MVP from './pages/Phase3MVP';
import Phase4Marketing from './pages/Phase4Marketing';
import Phase5Shitje from './pages/Phase5Shitje';
import PostMortem from './pages/PostMortem';
import FinalReport from './pages/FinalReport';
import ProgressIndicator from './components/ProgressIndicator';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/phase1" element={
            <>
              <ProgressIndicator />
              <Phase1Research />
            </>
          } />
          <Route path="/phase2" element={
            <>
              <ProgressIndicator />
              <Phase2Validim />
            </>
          } />
          <Route path="/phase3" element={
            <>
              <ProgressIndicator />
              <Phase3MVP />
            </>
          } />
          <Route path="/phase4" element={
            <>
              <ProgressIndicator />
              <Phase4Marketing />
            </>
          } />
          <Route path="/phase5" element={
            <>
              <ProgressIndicator />
              <Phase5Shitje />
            </>
          } />
          <Route path="/post-mortem" element={<PostMortem />} />
          <Route path="/final-report" element={<FinalReport />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

