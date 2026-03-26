import React, { useState, useEffect } from 'react';
import { Target, Calculator, ChevronRight, Info, TrendingUp } from 'lucide-react';
import { SEO } from '../layout/SEO';
import { Link } from 'react-router-dom';
import { AdPlaceholder } from '../layout/Layout';

export const GPAGoalCalculator = () => {
  const [currentGPA, setCurrentGPA] = useState<number>(3.2);
  const [currentCredits, setCurrentCredits] = useState<number>(60);
  const [targetGPA, setTargetGPA] = useState<number>(3.5);
  const [futureCredits, setFutureCredits] = useState<number>(30);
  const [requiredGPA, setRequiredGPA] = useState<number | null>(null);

  useEffect(() => {
    if (futureCredits > 0) {
      // Required GPA = (Target GPA * (Current + Future) - Current GPA * Current Credits) / Future Credits
      const result = (targetGPA * (currentCredits + futureCredits) - currentGPA * currentCredits) / futureCredits;
      setRequiredGPA(parseFloat(result.toFixed(2)));
    }
  }, [currentGPA, currentCredits, targetGPA, futureCredits]);

  const getMessage = () => {
    if (requiredGPA === null) return '';
    if (requiredGPA > 4.0) return "This goal might be impossible without extra credits or retaking classes.";
    if (requiredGPA > 3.8) return "A very ambitious goal! You'll need near-perfect grades.";
    if (requiredGPA < 2.0) return "You're in a great position to reach this goal easily.";
    return "A solid, achievable goal with consistent effort.";
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "FAQPage"],
    "name": "GPA Goal Calculator",
    "operatingSystem": "Any",
    "applicationCategory": "EducationalApplication",
    "description": "Calculate the grades you need in your remaining classes to reach your target GPA.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is it too late to raise my GPA?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It's never too late, but the earlier you start, the easier it is. Seniors have less mathematical leverage than freshmen."
        }
      },
      {
        "@type": "Question",
        "name": "What if my target GPA is impossible?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If the calculator shows you need over a 4.0, you might need to adjust your goal or look into grade replacement policies."
        }
      }
    ]
  };

  return (
    <>
      <SEO 
        title="GPA Goal Calculator - Plan Your Academic Success" 
        description="Calculate exactly what grades you need in your remaining classes to reach your target GPA. The ultimate tool for students wanting to improve their GPA."
        schema={schema}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <AdPlaceholder type="banner" />
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-navy dark:text-white mb-4">GPA Goal Calculator</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Find out exactly what GPA you need in your upcoming credits to reach your overall target GPA.</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-700 space-y-8 transition-colors">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Current GPA</label>
              <input 
                type="number" step="0.01"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
                value={currentGPA}
                onChange={(e) => setCurrentGPA(Number(e.target.value))}
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Credits Completed</label>
              <input 
                type="number"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
                value={currentCredits}
                onChange={(e) => setCurrentCredits(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Target GPA</label>
              <input 
                type="number" step="0.01"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
                value={targetGPA}
                onChange={(e) => setTargetGPA(Number(e.target.value))}
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Future Credits</label>
              <input 
                type="number"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
                value={futureCredits}
                onChange={(e) => setFutureCredits(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-navy dark:bg-slate-900 text-white p-12 rounded-[4rem] shadow-2xl overflow-hidden text-center transition-colors">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10">
              <span className="text-gold font-bold uppercase tracking-widest text-sm block mb-4">Required GPA</span>
              <div className="flex flex-col items-center justify-center gap-2 mb-6">
                <span className="text-8xl font-black">{requiredGPA}</span>
                <p className="text-white/70 text-sm font-medium leading-relaxed mt-4 max-w-xs">
                  {getMessage()}
                </p>
              </div>
              <div className="h-1 w-24 bg-gold mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <AdPlaceholder type="content" />

      {/* SEO Content Section */}
      <article className="mt-20 prose prose-slate dark:prose-invert max-w-none">
        <h2 className="text-3xl font-black text-navy dark:text-white mb-8">How to Improve Your GPA Using a Goal Calculator</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              If you're wondering <strong>how to improve your GPA</strong>, the first step is setting a realistic goal. Our <strong>GPA goal calculator</strong> helps you work backward from your desired result to find exactly what grades you need in your upcoming semesters.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">The Math of GPA Improvement</h3>
            <p>
              Improving your GPA becomes harder as you accumulate more credits. This is because each new grade has a smaller impact on the overall average. By using a goal calculator, you can see if your target is mathematically possible and what level of effort is required.
            </p>
            
            <p>
              For example, if you have a 3.0 and want a 3.5, you might need straight 'A's for the next two semesters. Knowing this helps you decide if you should also focus on <Link to="/tools/weighted-gpa-calculator" className="text-navy dark:text-gold font-bold underline">weighted GPA classes</Link> like AP or Honors to give your score an extra boost.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">Strategic Planning for Students</h3>
            <p>
              Don't just study hard—study smart. Use this tool to identify which classes are most critical for your goal. If a 4-credit class is dragging your average down, that's where you should focus your tutoring or extra study time.
            </p>
          </div>

          <aside className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 h-fit">
            <h4 className="text-lg font-bold text-navy dark:text-white mb-6">Success Resources</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/guides/how-to-improve-your-gpa" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> 5 Tips to Boost GPA
                </Link>
              </li>
              <li>
                <Link to="/tools/final-exam-calculator" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> Final Exam Target
                </Link>
              </li>
            </ul>
          </aside>
        </div>

        <h3 className="text-2xl font-bold text-navy dark:text-gold mt-12 mb-8">GPA Goal FAQ</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">Is it too late to raise my GPA?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">It's never too late, but the earlier you start, the easier it is. Seniors have less "mathematical leverage" than freshmen.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">What if my goal is impossible?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">If the calculator shows you need over a 4.0 (unweighted), you might need to adjust your goal or look into grade replacement policies at your school.</p>
          </div>
        </div>
      </article>

      <AdPlaceholder type="content" />
    </div>
    </>
  );
};
