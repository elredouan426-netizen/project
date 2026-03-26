import React, { useState, useEffect } from 'react';
import { Percent, Calculator, ChevronRight, Info } from 'lucide-react';

export const PercentageCalculator = () => {
  const [earned, setEarned] = useState<number>(45);
  const [total, setTotal] = useState<number>(50);
  const [percentage, setPercentage] = useState<number>(0);
  const [letterGrade, setLetterGrade] = useState<string>('');

  useEffect(() => {
    if (total > 0) {
      const result = (earned / total) * 100;
      setPercentage(parseFloat(result.toFixed(2)));
      
      // Calculate Letter Grade
      if (result >= 90) setLetterGrade('A');
      else if (result >= 80) setLetterGrade('B');
      else if (result >= 70) setLetterGrade('C');
      else if (result >= 60) setLetterGrade('D');
      else setLetterGrade('F');
    }
  }, [earned, total]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-navy mb-4">Percentage Grade Calculator</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Quickly calculate your test or assignment percentage and see your corresponding letter grade.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100 space-y-8">
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              Points Earned
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-2xl font-bold text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none transition-all"
              value={earned}
              onChange={(e) => setEarned(Number(e.target.value))}
            />
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Possible Points
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-2xl font-bold text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none transition-all"
              value={total}
              onChange={(e) => setTotal(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="relative">
          <div className="bg-navy text-white p-12 rounded-[4rem] shadow-2xl overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10">
              <span className="text-gold font-bold uppercase tracking-widest text-sm block mb-4">Your Result</span>
              <div className="flex flex-col items-center justify-center gap-2 mb-6">
                <span className="text-8xl font-black">{percentage}%</span>
                <span className="text-4xl font-bold text-gold">Grade: {letterGrade}</span>
              </div>
              <div className="h-1 w-24 bg-gold mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-white p-8 rounded-3xl border border-slate-100 shadow-lg">
        <h3 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
          <Info size={20} className="text-gold" />
          Standard Grading Scale
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { range: '90-100%', grade: 'A' },
            { range: '80-89%', grade: 'B' },
            { range: '70-79%', grade: 'C' },
            { range: '60-69%', grade: 'D' },
            { range: '0-59%', grade: 'F' }
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 p-4 rounded-2xl text-center">
              <div className="text-2xl font-black text-navy">{item.grade}</div>
              <div className="text-xs font-bold text-slate-400 uppercase">{item.range}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
