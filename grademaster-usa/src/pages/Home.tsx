import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Target, TrendingUp, GraduationCap, ChevronRight, Star, Shield, Zap, Percent } from 'lucide-react';
import { SEO } from '../components/layout/SEO';

export const Home = () => {
  return (
    <>
      <SEO 
        title="Academic Tools for US Students" 
        description="Free GPA calculators, final exam predictors, study planners, and essay tools designed for American high school and college students."
      />
      <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative bg-navy text-white pt-32 pb-48 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 rounded-full -mr-64 -mt-64 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-bold mb-8 animate-pulse">
            <Star size={16} fill="currentColor" />
            Trusted by 500,000+ US Students
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-tight mb-8">
            Master Your <span className="text-gold">Grades</span>. <br />
            Own Your <span className="text-gold">Future</span>.
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
            The most accurate weighted GPA calculator, grade predictor, and academic tracker built specifically for high school and college students in the USA.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/tools/weighted-gpa-calculator" className="bg-gold text-navy px-10 py-5 rounded-full font-black text-lg shadow-2xl hover:bg-white hover:scale-105 transition-all flex items-center gap-2">
              Calculate GPA Now
              <ChevronRight size={24} />
            </Link>
            <Link to="/tools/final-exam-calculator" className="text-white font-bold hover:text-gold transition-colors flex items-center gap-2">
              Final Exam Predictor
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 -mt-32 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              title: "Weighted GPA", 
              desc: "Calculate your GPA with Honors, AP, and IB weights on a 4.0, 4.5, or 5.0 scale.", 
              icon: <Calculator size={32} />, 
              link: "/tools/weighted-gpa-calculator",
              color: "bg-blue-600"
            },
            { 
              title: "Final Exam Score", 
              desc: "Find out exactly what you need on your final to get the grade you want.", 
              icon: <Target size={32} />, 
              link: "/tools/final-exam-calculator",
              color: "bg-amber-500"
            },
            { 
              title: "Study Plan", 
              desc: "Generate a personalized study schedule based on your subjects and exam dates.", 
              icon: <TrendingUp size={32} />, 
              link: "/tools/study-schedule-generator",
              color: "bg-emerald-500"
            },
            { 
              title: "Essay Titles", 
              desc: "Get professional and creative title ideas for your academic essays instantly.", 
              icon: <Calculator size={32} />, // Reusing icon or finding better one
              link: "/tools/essay-title-generator",
              color: "bg-indigo-500"
            },
            { 
              title: "Word to Pages", 
              desc: "Convert your word count to estimated pages based on academic formatting.", 
              icon: <GraduationCap size={32} />, 
              link: "/tools/word-to-pages-converter",
              color: "bg-rose-500"
            },
            { 
              title: "Degree Progress", 
              desc: "Track your credits and see how close you are to graduation milestones.", 
              icon: <GraduationCap size={32} />, 
              link: "/tools/degree-progress",
              color: "bg-cyan-500"
            },
            { 
              title: "Grade Percentage", 
              desc: "Calculate your score percentage and letter grade for any test or assignment.", 
              icon: <Percent size={32} />, 
              link: "/tools/percentage-calculator",
              color: "bg-purple-500"
            },
            { 
              title: "GPA to Percentage", 
              desc: "Convert your 4.0 scale GPA to a percentage grade for applications.", 
              icon: <Calculator size={32} />, 
              link: "/tools/gpa-to-percentage",
              color: "bg-orange-500"
            },
            { 
              title: "GPA Goal", 
              desc: "Calculate the GPA needed in future classes to reach your target goal.", 
              icon: <Target size={32} />, 
              link: "/tools/gpa-goal-calculator",
              color: "bg-teal-500"
            }
          ].map((tool, i) => (
            <Link key={i} to={tool.link} className="bg-white dark:bg-slate-800 p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-700 hover:border-gold dark:hover:border-gold hover:-translate-y-2 transition-all group flex flex-col h-full">
              <div className={`${tool.color} text-white p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform`}>
                {tool.icon}
              </div>
              <h3 className="text-2xl font-bold text-navy dark:text-white mb-4">{tool.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8 flex-grow">{tool.desc}</p>
              <div className="flex items-center text-navy dark:text-gold font-bold gap-2 group-hover:text-gold transition-colors mt-auto">
                Open Tool
                <ChevronRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-navy dark:text-white mb-4">Why Students Choose GradeMaster</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Built by educators and students, for students. We know what matters most to your academic success.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: <Shield className="text-gold" />, title: "Privacy First", desc: "Your data stays on your device. We don't track your personal info." },
            { icon: <Zap className="text-gold" />, title: "Lightning Fast", desc: "No loading screens. Get your results instantly as you type." },
            { icon: <TrendingUp className="text-gold" />, title: "Live Tracking", desc: "See your GPA change in real-time as you add new courses." },
            { icon: <Star className="text-gold" />, title: "US Standards", desc: "Fully compliant with US high school and college grading scales." }
          ].map((f, i) => (
            <div key={i} className="space-y-4">
              <div className="bg-navy dark:bg-slate-800 p-3 rounded-xl w-fit text-white transition-colors">{f.icon}</div>
              <h4 className="text-lg font-bold text-navy dark:text-white">{f.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-navy rounded-[4rem] p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full bg-gold/5 opacity-50"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-8">Ready to reach your GPA goals?</h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">Join thousands of students who use GradeMaster USA to take control of their academic journey.</p>
            <Link to="/tools/weighted-gpa-calculator" className="bg-gold text-navy px-12 py-6 rounded-full font-black text-xl shadow-xl hover:bg-white hover:scale-110 transition-all inline-block">
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};
