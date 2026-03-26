import React from 'react';
import { useAcademicStore } from '../../store/useAcademicStore';
import { GraduationCap, TrendingUp, CheckCircle, Target, ArrowRight } from 'lucide-react';

export const DegreeProgress = () => {
  const { degreeCreditsRequired, degreeCreditsCompleted, setDegreeCredits, calculateGPA } = useAcademicStore();
  const progress = Math.min(100, Math.max(0, (degreeCreditsCompleted / degreeCreditsRequired) * 100));
  const currentGPA = calculateGPA();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-navy p-3 rounded-2xl text-white">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-2xl font-bold text-navy">Degree Progress Tracking</h2>
            </div>

            <div className="space-y-12">
              <div className="relative pt-1">
                <div className="flex mb-4 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-navy bg-navy/10">
                      Overall Completion
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold inline-block text-navy">
                      {progress.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-slate-100">
                  <div 
                    style={{ width: `${progress}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-navy transition-all duration-1000 ease-out rounded-full"
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Credits Completed</label>
                  <input 
                    type="number" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none"
                    value={degreeCreditsCompleted}
                    onChange={(e) => setDegreeCredits(degreeCreditsRequired, Number(e.target.value))}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Credits Required</label>
                  <input 
                    type="number" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none"
                    value={degreeCreditsRequired}
                    onChange={(e) => setDegreeCredits(Number(e.target.value), degreeCreditsCompleted)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-navy text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl font-bold">Path to 4.0 GPA</h3>
                <p className="text-white/70 text-sm">Based on your current progress, here's how you're tracking toward your goals.</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50 block mb-1">Current</span>
                  <span className="text-4xl font-black text-gold">{currentGPA.toFixed(2)}</span>
                </div>
                <ArrowRight className="text-white/30 hidden md:block" />
                <div className="text-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50 block mb-1">Goal</span>
                  <span className="text-4xl font-black text-white">4.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
            <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-gold" />
              Quick Stats
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <span className="text-sm font-medium text-slate-500">Remaining Credits</span>
                <span className="text-lg font-bold text-navy">{Math.max(0, degreeCreditsRequired - degreeCreditsCompleted)}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <span className="text-sm font-medium text-slate-500">Semesters Tracked</span>
                <span className="text-lg font-bold text-navy">{useAcademicStore.getState().semesters.length}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <span className="text-sm font-medium text-slate-500">Status</span>
                <span className="text-xs font-bold uppercase px-2 py-1 bg-green-100 text-green-700 rounded-md">On Track</span>
              </div>
            </div>
          </div>

          <div className="bg-gold p-6 rounded-3xl shadow-lg text-navy">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CheckCircle size={20} />
              Academic Milestones
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-navy/20 flex items-center justify-center">
                  {progress >= 25 && <div className="w-2 h-2 bg-navy rounded-full"></div>}
                </div>
                Freshman Year (25%)
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-navy/20 flex items-center justify-center">
                  {progress >= 50 && <div className="w-2 h-2 bg-navy rounded-full"></div>}
                </div>
                Sophomore Year (50%)
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-navy/20 flex items-center justify-center">
                  {progress >= 75 && <div className="w-2 h-2 bg-navy rounded-full"></div>}
                </div>
                Junior Year (75%)
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-navy/20 flex items-center justify-center">
                  {progress >= 100 && <div className="w-2 h-2 bg-navy rounded-full"></div>}
                </div>
                Senior Year (100%)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
