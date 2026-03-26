import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useEffect } from 'react';
import { Header, Footer, AdPlaceholder } from './components/layout/Layout';
import { Home } from './pages/Home';
import { WeightedGPACalculator } from './components/calculators/WeightedGPACalculator';
import { FinalExamCalculator } from './components/calculators/FinalExamCalculator';
import { DegreeProgress } from './components/calculators/DegreeProgress';
import { EssayTitleGenerator } from './components/calculators/EssayTitleGenerator';
import { StudyScheduleGenerator } from './components/calculators/StudyScheduleGenerator';
import { WordToPagesConverter } from './components/calculators/WordToPagesConverter';
import { PercentageCalculator } from './components/calculators/PercentageCalculator';
import { GPAToPercentage } from './components/calculators/GPAToPercentage';
import { GPAGoalCalculator } from './components/calculators/GPAGoalCalculator';
import { HowToCalculateGPA, WhatIsWeightedGPA, USGPAScaleExplained, HowToImproveGPA } from './pages/Articles';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col transition-colors duration-300">
          <Header />
          
          <main className="flex-grow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <AdPlaceholder type="banner" />
              
              <Routes>
                <Route path="/" element={<Home />} />
                
                {/* Tools */}
                <Route path="/tools/weighted-gpa-calculator" element={<WeightedGPACalculator />} />
                <Route path="/tools/final-exam-calculator" element={<FinalExamCalculator />} />
                <Route path="/tools/degree-progress" element={<DegreeProgress />} />
                <Route path="/tools/essay-title-generator" element={<EssayTitleGenerator />} />
                <Route path="/tools/study-schedule-generator" element={<StudyScheduleGenerator />} />
                <Route path="/tools/word-to-pages-converter" element={<WordToPagesConverter />} />
                <Route path="/tools/percentage-calculator" element={<PercentageCalculator />} />
                <Route path="/tools/gpa-to-percentage" element={<GPAToPercentage />} />
                <Route path="/tools/gpa-goal-calculator" element={<GPAGoalCalculator />} />
                
                {/* Guides */}
                <Route path="/guides/how-to-calculate-gpa" element={<HowToCalculateGPA />} />
                <Route path="/guides/what-is-weighted-gpa" element={<WhatIsWeightedGPA />} />
                <Route path="/guides/us-gpa-scale-explained" element={<USGPAScaleExplained />} />
                <Route path="/guides/how-to-improve-your-gpa" element={<HowToImproveGPA />} />
                
                {/* Fallback */}
                <Route path="*" element={<Home />} />
              </Routes>
              
              <AdPlaceholder type="content" />
            </div>
          </main>

          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}
