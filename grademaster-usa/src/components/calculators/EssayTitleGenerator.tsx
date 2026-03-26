import React, { useState } from 'react';
import { PenTool, Sparkles, Copy, RefreshCw, ChevronRight } from 'lucide-react';

const TITLE_TEMPLATES = {
  academic: [
    "The Impact of {topic} on Modern Society",
    "A Comprehensive Analysis of {topic}",
    "Exploring the Relationship Between {topic} and {subtopic}",
    "The Evolution of {topic}: From Theory to Practice",
    "Critical Perspectives on {topic} in the 21st Century"
  ],
  creative: [
    "Beyond the Surface: The Hidden World of {topic}",
    "The {topic} Revolution: A New Era",
    "Unlocking the Secrets of {topic}",
    "The Art of {topic}: A Journey Through Time",
    "Echoes of {topic}: A Narrative Exploration"
  ],
  persuasive: [
    "Why {topic} Matters More Than Ever",
    "The Case for {topic}: A Call to Action",
    "Redefining {topic}: Breaking the Status Quo",
    "The Urgent Need for {topic} Reform",
    "Debunking the Myths of {topic}"
  ],
  question: [
    "Is {topic} the Solution to Our Problems?",
    "How Does {topic} Shape Our Future?",
    "What Can We Learn from {topic}?",
    "Why is {topic} Still Relevant Today?",
    "Could {topic} Be the Key to Success?"
  ]
};

export const EssayTitleGenerator = () => {
  const [topic, setTopic] = useState('');
  const [subtopic, setSubtopic] = useState('');
  const [generatedTitles, setGeneratedTitles] = useState<{ type: string, titles: string[] }[]>([]);

  const generateTitles = () => {
    if (!topic) return;

    const results = Object.entries(TITLE_TEMPLATES).map(([type, templates]) => ({
      type: type.charAt(0).toUpperCase() + type.slice(1),
      titles: templates.map(t => 
        t.replace(/{topic}/g, topic)
         .replace(/{subtopic}/g, subtopic || 'Related Factors')
      )
    }));

    setGeneratedTitles(results);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Title copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-navy mb-4">Essay Title Generator</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Stuck on your title? Enter your topic and get dozens of professional, creative, and academic title ideas instantly.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Main Topic</label>
            <input 
              type="text" 
              placeholder="e.g. Climate Change"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-medium text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none transition-all"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Subtopic (Optional)</label>
            <input 
              type="text" 
              placeholder="e.g. Renewable Energy"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-medium text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none transition-all"
              value={subtopic}
              onChange={(e) => setSubtopic(e.target.value)}
            />
          </div>
        </div>

        <button 
          onClick={generateTitles}
          className="w-full bg-navy text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-navy/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
          <Sparkles size={20} className="text-gold" />
          Generate Titles
        </button>
      </div>

      {generatedTitles.length > 0 && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {generatedTitles.map((group, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                <div className="w-2 h-6 bg-gold rounded-full"></div>
                {group.type} Titles
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {group.titles.map((title, j) => (
                  <div key={j} className="group bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between hover:border-gold hover:shadow-md transition-all">
                    <span className="text-slate-700 font-medium">{title}</span>
                    <button 
                      onClick={() => copyToClipboard(title)}
                      className="p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-lg transition-all"
                      title="Copy to clipboard"
                    >
                      <Copy size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-20 bg-navy text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <PenTool className="text-gold" />
            Writing Tips
          </h3>
          <ul className="space-y-4 text-white/80">
            <li className="flex gap-3">
              <ChevronRight className="text-gold shrink-0" />
              <span><strong>Keep it concise:</strong> A good title is usually under 10 words.</span>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-gold shrink-0" />
              <span><strong>Use strong verbs:</strong> Instead of "The Study of," try "Analyzing" or "Exploring."</span>
            </li>
            <li className="flex gap-3">
              <ChevronRight className="text-gold shrink-0" />
              <span><strong>Match the tone:</strong> Ensure your title reflects the actual content of your essay.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
