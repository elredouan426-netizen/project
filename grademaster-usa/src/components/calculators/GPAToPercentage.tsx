import React, { useState, useEffect } from 'react';
import { Percent, Calculator, ChevronRight, Info, ArrowRightLeft } from 'lucide-react';
import { SEO } from '../layout/SEO';
import { Link } from 'react-router-dom';
import { AdPlaceholder } from '../layout/Layout';

export const GPAToPercentage = () => {
  const [gpa, setGpa] = useState<number>(3.5);
  const [percentage, setPercentage] = useState<number>(0);

  useEffect(() => {
    // Standard conversion: (GPA / 4.0) * 100
    const result = (gpa / 4.0) * 100;
    setPercentage(parseFloat(result.toFixed(2)));
  }, [gpa]);

  const schema = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "FAQPage"],
    "name": "GPA to Percentage Converter",
    "operatingSystem": "Any",
    "applicationCategory": "EducationalApplication",
    "description": "Convert your 4.0 scale GPA to a percentage grade instantly.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is a 4.0 GPA always 100%?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not necessarily. In most US schools, any grade between 93% and 100% is considered a 4.0 (A)."
        }
      },
      {
        "@type": "Question",
        "name": "How do I convert weighted GPA to percentage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Weighted GPAs are harder to convert. Usually, you convert the unweighted version first to get an accurate percentage."
        }
      }
    ]
  };

  return (
    <>
      <SEO 
        title="GPA to Percentage Converter - US Conversion Chart" 
        description="Convert your 4.0 GPA to a percentage quickly and accurately. View our GPA to percentage conversion chart for US high schools and colleges."
        schema={schema}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <AdPlaceholder type="banner" />
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-navy dark:text-white mb-4">GPA to Percentage Converter</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Convert your 4.0 scale GPA to a percentage grade instantly. Perfect for international students and scholarship applications.</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-700 space-y-8 transition-colors">
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              GPA (4.0 Scale)
            </label>
            <input 
              type="number" 
              step="0.01"
              min="0"
              max="4.0"
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-6 py-4 text-2xl font-bold text-navy dark:text-white focus:ring-4 focus:ring-navy/10 dark:focus:ring-gold/10 focus:border-navy dark:focus:border-gold outline-none transition-all"
              value={gpa}
              onChange={(e) => setGpa(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="relative">
          <div className="bg-navy dark:bg-slate-900 text-white p-12 rounded-[4rem] shadow-2xl overflow-hidden text-center transition-colors">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10">
              <span className="text-gold font-bold uppercase tracking-widest text-sm block mb-4">Percentage Result</span>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="text-8xl font-black">{percentage}%</span>
              </div>
              <div className="h-1 w-24 bg-gold mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-lg transition-colors">
        <h3 className="text-xl font-bold text-navy dark:text-white mb-6 flex items-center gap-2">
          <Info size={20} className="text-gold" />
          Common GPA to Percentage Table
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { gpa: '4.0', pct: '95-100%' },
            { gpa: '3.7', pct: '90-92%' },
            { gpa: '3.3', pct: '87-89%' },
            { gpa: '3.0', pct: '83-86%' },
            { gpa: '2.7', pct: '80-82%' },
            { gpa: '2.3', pct: '77-79%' },
            { gpa: '2.0', pct: '73-76%' },
            { gpa: '1.0', pct: '65-66%' }
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl text-center transition-colors">
              <div className="text-2xl font-black text-navy dark:text-white">{item.gpa}</div>
              <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">{item.pct}</div>
            </div>
          ))}
        </div>
      </div>

      <AdPlaceholder type="content" />

      {/* SEO Content Section */}
      <article className="mt-20 prose prose-slate dark:prose-invert max-w-none">
        <h2 className="text-3xl font-black text-navy dark:text-white mb-8">Understanding the GPA to Percentage Conversion Chart US</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              Many international students and even US students often need to translate their numerical average into a percentage. Our <strong>GPA to percentage conversion chart US</strong> provides a standardized way to understand how a 4.0 scale relates to a 100% scale.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">Common Conversion Values</h3>
            <p>
              While every school has its own specific policy, the general rule of thumb for conversion is:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>4.0 GPA:</strong> 95% - 100% (A)</li>
              <li><strong>3.5 GPA:</strong> 90% - 94% (A-)</li>
              <li><strong>3.0 GPA:</strong> 85% - 89% (B)</li>
              <li><strong>2.5 GPA:</strong> 80% - 84% (B-)</li>
            </ul>
            
            <p>
              If you are calculating your current standing, make sure to use our <Link to="/tools/weighted-gpa-calculator" className="text-navy dark:text-gold font-bold underline">weighted GPA calculator</Link> first to ensure your base number is accurate before converting.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">Why Convert GPA to Percentage?</h3>
            <p>
              Some scholarship applications, international universities, and job recruiters prefer to see a percentage grade rather than a GPA. It provides a more granular view of a student's performance across all subjects.
            </p>
          </div>

          <aside className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 h-fit">
            <h4 className="text-lg font-bold text-navy dark:text-white mb-6">Related Guides</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/guides/us-gpa-scale-explained" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> US GPA Scale Guide
                </Link>
              </li>
              <li>
                <Link to="/guides/how-to-calculate-gpa" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> How to Calculate GPA
                </Link>
              </li>
            </ul>
          </aside>
        </div>

        <h3 className="text-2xl font-bold text-navy dark:text-gold mt-12 mb-8">Conversion FAQ</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">Is a 4.0 always 100%?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Not necessarily. In most US schools, any grade between 93% and 100% is considered a 4.0 (A).</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">How do I convert weighted GPA?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Weighted GPAs (above 4.0) are harder to convert to percentages. Usually, you convert the unweighted version first.</p>
          </div>
        </div>
      </article>

      <AdPlaceholder type="content" />
    </div>
    </>
  );
};
