import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DailyChallengePage from "./pages/DailyChallengePage";
import QuestionPage from './pages/QuestionPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DailyChallengePage />} />
        <Route path="/question/:id" element={<QuestionPage />} />
      </Routes>
    </BrowserRouter>
  );
}