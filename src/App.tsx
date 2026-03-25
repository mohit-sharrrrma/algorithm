import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PitchDeck from './pages/PitchDeck';
import OpenSource from './pages/OpenSource';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pitch-deck" element={<PitchDeck />} />
        <Route path="/open-source" element={<OpenSource />} />
      </Routes>
    </BrowserRouter>
  );
}
