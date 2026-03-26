import React, { useState, useEffect } from 'react';
import { Calculator, Target, Percent, ChevronRight, Info } from 'lucide-react';
import { SEO } from '../layout/SEO';
import { Link } from 'react-router-dom';
import { AdPlaceholder } from '../layout/Layout';

export const FinalExamCalculator = () => {
  const [currentGrade, setCurrentGrade] = useState<number>(85);
  const [targetGrade, setTargetGrade] = useState<number>(90);
  const [examWeight, setExamWeight] = useState<number>(20);
  const [requiredScore, setRequiredScore] = useState<number | null>(null);

  useEffect(() => {
    const weightDecimal = examWeight / 100;
    const currentWeight = 1 - weightDecimal;
    const score = (targetGrade - (currentGrade * currentWeight)) / weightDecimal;
    setRequiredScore(parseFloat(score.toFixed(2)));
  }, [currentGrade, targetGrade, examWeight]);

  const getMessage = () => {
    if (requiredScore === null) return '';
    if (requiredScore > 100) return "Ouch! You'll need extra credit to reach this goal.";
    if (requiredScore > 90) return "You've got this! Study hard.";
    if (requiredScore < 60) return "Easy peasy! You're in great shape.";
    return "Totally doable with some solid review.";
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "FAQPage"],
    "name": "Final Exam Grade Calculator",
    "operatingSystem": "Any",
    "applicationCategory": "EducationalApplication",
    "description": "Calculate the score you need on your final exam to reach your target grade.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What if I need more than 100% on my final?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If the calculator says you need over 100%, it means your current grade is too low to reach your target, even with a perfect final score. You may need extra credit."
        }
      },
      {
        "@type": "Question",
        "name": "How accurate is the final exam calculator?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The calculator is mathematically accurate based on the inputs you provide. Double-check your syllabus for the exact weight of your final exam."
        }
      }
    ]
  };

  return (
    <>
      <SEO 
        title="Final Exam Grade Calculator - What Score Do I Need?" 
        description="Calculate the exact score you need on your final exam to reach your target grade. Simple and accurate final grade calculator for students."
        schema={schema}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <AdPlaceholder type="banner" />
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-navy dark:text-white mb-4">Final Exam Grade Calculator</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Find out exactly what score you need on your final exam to reach your target grade for the course.</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 transition-colors">
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <Calculator size={16} className="text-navy dark:text-gold" />
              Current Grade (%)
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-4 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
              value={currentGrade}
              onChange={(e) => setCurrentGrade(Number(e.target.value))}
            />
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <Target size={16} className="text-gold" />
              Target Grade (%)
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-4 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
              value={targetGrade}
              onChange={(e) => setTargetGrade(Number(e.target.value))}
            />
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <Percent size={16} className="text-navy dark:text-gold" />
              Final Exam Weight (%)
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-4 text-xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
              value={examWeight}
              onChange={(e) => setExamWeight(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="relative">
          <div className="bg-navy dark:bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl overflow-hidden transition-colors">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
            
            <div className="relative z-10 text-center">
              <span className="text-gold font-bold uppercase tracking-widest text-sm block mb-4">Required Score</span>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="text-8xl font-black">{requiredScore}%</span>
              </div>
              <p className="text-white/80 text-lg font-medium leading-relaxed mb-8">
                {getMessage()}
              </p>
              
              <div className="h-1 w-24 bg-gold mx-auto rounded-full"></div>
            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-4 text-slate-400 dark:text-slate-500 text-sm font-medium">
            <span>Calculation: (Target - (Current * (1 - Weight))) / Weight</span>
          </div>
        </div>
      </div>

      <AdPlaceholder type="content" />

      {/* SEO Content Section */}
      <article className="mt-20 prose prose-slate dark:prose-invert max-w-none">
        <h2 className="text-3xl font-black text-navy dark:text-white mb-8">Why a Final Exam Grade Calculator is Needed</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              As the semester comes to a close, every student asks the same question: <strong>"What score do I need on my final exam?"</strong> This is where a <strong>final exam grade calculator needed</strong> for your academic success comes into play. Instead of guessing or doing complex math by hand, our tool provides an instant, accurate answer.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">How the Final Grade Calculation Works</h3>
            <p>
              The math behind your final grade is based on a weighted average. Most courses divide your grade into categories like homework, quizzes, midterms, and the final exam. The final exam usually carries a significant weight, often between 15% and 30% of your total grade.
            </p>
            
            <p>
              To find your required score manually, you would use the formula: <br/>
              <code>Required = (Target - (Current * (1 - Weight))) / Weight</code><br/>
              But why struggle with formulas when you can use our <strong>final exam calculator</strong>? It takes the stress out of finals week by giving you a clear target to aim for.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">Strategies for Finals Week</h3>
            <p>
              Once you know the score you need, you can prioritize your study time. If you only need a 65% to keep your 'A', you might spend more time studying for a class where you need a 92%. This strategic approach is key to maintaining a high <Link to="/tools/weighted-gpa-calculator" className="text-navy dark:text-gold font-bold underline">weighted GPA</Link>.
            </p>
          </div>

          <aside className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 h-fit">
            <h4 className="text-lg font-bold text-navy dark:text-white mb-6">Related Tools</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/tools/study-schedule-generator" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> Study Plan Generator
                </Link>
              </li>
              <li>
                <Link to="/tools/gpa-goal-calculator" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> GPA Goal Calculator
                </Link>
              </li>
            </ul>
          </aside>
        </div>

        <h3 className="text-2xl font-bold text-navy dark:text-gold mt-12 mb-8">Final Exam FAQ</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">What if I need more than 100%?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">If the calculator says you need over 100%, it means your current grade is too low to reach your target, even with a perfect final. You may need extra credit.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">How accurate is this calculator?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">It is 100% mathematically accurate based on the inputs you provide. Double-check your syllabus for the exact weight of your final.</p>
          </div>
        </div>
      </article>

      <AdPlaceholder type="content" />
    </div>
    </>
  );
};
