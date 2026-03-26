import React, { useState, useEffect } from 'react';
import { FileText, Type, AlignLeft, ChevronRight, Info } from 'lucide-react';

export const WordToPagesConverter = () => {
  const [wordCount, setWordCount] = useState<number>(1000);
  const [fontSize, setFontSize] = useState<number>(12);
  const [spacing, setSpacing] = useState<string>('Double');
  const [fontFamily, setFontFamily] = useState<string>('Times New Roman');
  const [pages, setPages] = useState<number>(0);

  const FONT_MULTIPLIERS: Record<string, number> = {
    'Times New Roman': 1.0,
    'Arial': 1.1,
    'Courier New': 1.3,
    'Verdana': 1.2,
    'Calibri': 0.95
  };

  const SPACING_MULTIPLIERS: Record<string, number> = {
    'Single': 1.0,
    '1.5': 1.5,
    'Double': 2.0
  };

  useEffect(() => {
    // Base: 500 words per page for Single Spacing, 12pt Times New Roman
    const baseWordsPerPage = 500;
    const fontMultiplier = FONT_MULTIPLIERS[fontFamily] || 1.0;
    const spacingMultiplier = SPACING_MULTIPLIERS[spacing] || 2.0;
    const sizeMultiplier = fontSize / 12;

    const adjustedWordsPerPage = baseWordsPerPage / (fontMultiplier * spacingMultiplier * sizeMultiplier);
    const calculatedPages = wordCount / adjustedWordsPerPage;
    
    setPages(parseFloat(calculatedPages.toFixed(2)));
  }, [wordCount, fontSize, spacing, fontFamily]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-navy mb-4">Word Count to Pages Converter</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Convert your word count to an estimated number of pages based on standard academic formatting settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100 space-y-8">
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <FileText size={16} className="text-navy" />
              Word Count
            </label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-2xl font-bold text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none transition-all"
              value={wordCount}
              onChange={(e) => setWordCount(Number(e.target.value))}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Type size={16} className="text-gold" />
                Font Family
              </label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none"
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
              >
                {Object.keys(FONT_MULTIPLIERS).map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <AlignLeft size={16} className="text-navy" />
                Line Spacing
              </label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none"
                value={spacing}
                onChange={(e) => setSpacing(e.target.value)}
              >
                {Object.keys(SPACING_MULTIPLIERS).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              Font Size (pt)
            </label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="8" 
                max="24" 
                step="1"
                className="flex-grow h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-navy"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
              />
              <span className="text-lg font-bold text-navy w-12 text-center">{fontSize}</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-navy text-white p-12 rounded-[4rem] shadow-2xl overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10">
              <span className="text-gold font-bold uppercase tracking-widest text-sm block mb-4">Estimated Pages</span>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="text-9xl font-black">{pages}</span>
              </div>
              <p className="text-white/60 text-lg font-medium leading-relaxed mb-8">
                Based on standard academic formatting (1-inch margins).
              </p>
              <div className="h-1 w-24 bg-gold mx-auto rounded-full"></div>
            </div>
          </div>
          
          <div className="mt-12 bg-white p-8 rounded-3xl border border-slate-100 shadow-lg flex gap-4 items-start">
            <div className="bg-gold/10 p-2 rounded-lg text-gold">
              <Info size={20} />
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-navy">Pro Tip: Standard Formatting</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Most academic essays require 12pt Times New Roman with Double Spacing. This typically results in about 250-300 words per page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
