import React from 'react';
import { useAcademicStore, GradeWeight } from '../../store/useAcademicStore';
import { Plus, Trash2, Download, Share2, Copy, AlertCircle, X, ChevronRight, Award, TrendingUp, Info } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { SEO } from '../layout/SEO';
import { Link } from 'react-router-dom';
import { AdPlaceholder } from '../layout/Layout';

export const WeightedGPACalculator = () => {
  const { 
    semesters, 
    addSemester, 
    removeSemester, 
    addCourse, 
    updateCourse, 
    removeCourse,
    calculateGPA 
  } = useAcademicStore();

  const overallGPA = calculateGPA();

  const handleDownloadPDF = async () => {
    const element = document.getElementById('gpa-report');
    if (!element) return;
    
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('GradeMaster-GPA-Report.pdf');
  };

  const handleCopyGPA = () => {
    navigator.clipboard.writeText(`My Cumulative GPA is ${overallGPA.toFixed(2)} - Calculated via GradeMaster USA`);
    alert('GPA result copied to clipboard!');
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "FAQPage"],
    "name": "Weighted GPA Calculator",
    "operatingSystem": "Any",
    "applicationCategory": "EducationalApplication",
    "description": "Calculate your high school weighted GPA with AP and Honors classes using our free tool.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do AP classes affect my GPA?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "AP classes are typically weighted on a 5.0 scale, meaning an 'A' is worth 5 points instead of 4. This can significantly boost your overall GPA."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between weighted and unweighted GPA?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Unweighted GPA treats all classes equally on a 4.0 scale. Weighted GPA gives extra points for more difficult courses like AP and Honors."
        }
      }
    ]
  };

  return (
    <>
      <SEO 
        title="Weighted GPA Calculator - High School & College" 
        description="Calculate your high school weighted GPA with AP and Honors classes. Free, accurate, and easy-to-use GPA calculator for US students."
        schema={schema}
      />
      <div className="max-w-5xl mx-auto px-4 py-8">
      <AdPlaceholder type="banner" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-navy dark:text-white mb-2">Weighted GPA Calculator for High School</h1>
          <p className="text-slate-500 dark:text-slate-400">The most accurate tool to calculate your high school GPA with AP, IB, and Honors weights.</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border-t-4 border-gold min-w-[200px] text-center transition-colors">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-1">Cumulative GPA</span>
          <span className="text-5xl font-black text-navy dark:text-white">{overallGPA.toFixed(2)}</span>
          <div className="flex justify-center gap-2 mt-4">
            <button onClick={handleCopyGPA} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-500 dark:text-slate-400 transition-colors" title="Copy Result">
              <Copy size={18} />
            </button>
            <button onClick={handleDownloadPDF} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-500 dark:text-slate-400 transition-colors" title="Download PDF">
              <Download size={18} />
            </button>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-500 dark:text-slate-400 transition-colors" title="Share Result">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>

      <div id="gpa-report" className="space-y-12">
        {semesters.map((semester) => (
          <div key={semester.id} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
            <div className="bg-slate-50 dark:bg-slate-900/50 px-6 py-4 flex justify-between items-center border-bottom border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-navy dark:text-white">{semester.name}</h2>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Semester GPA: <span className="text-navy dark:text-gold font-bold">{calculateGPA(semester.id).toFixed(2)}</span>
                </span>
                <button 
                  onClick={() => removeSemester(semester.id)}
                  className="text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="hidden md:grid grid-cols-12 gap-4 mb-4 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-2">
                <div className="col-span-5">Course Name</div>
                <div className="col-span-2">Grade</div>
                <div className="col-span-2">Credits</div>
                <div className="col-span-2">Weight</div>
                <div className="col-span-1"></div>
              </div>

              <div className="space-y-3">
                {semester.courses.map((course) => (
                  <div key={course.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/50 dark:bg-slate-900/30 p-2 rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all">
                    <div className="col-span-1 md:col-span-5">
                      <input 
                        type="text" 
                        placeholder="e.g. AP Calculus"
                        className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-3 py-2 text-sm text-navy dark:text-white focus:ring-2 focus:ring-navy/20 dark:focus:ring-gold/20 focus:border-navy dark:focus:border-gold outline-none transition-colors"
                        value={course.name}
                        onChange={(e) => updateCourse(semester.id, course.id, { name: e.target.value })}
                      />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <select 
                        className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-3 py-2 text-sm text-navy dark:text-white focus:ring-2 focus:ring-navy/20 dark:focus:ring-gold/20 focus:border-navy dark:focus:border-gold outline-none transition-colors"
                        value={course.grade}
                        onChange={(e) => updateCourse(semester.id, course.id, { grade: e.target.value })}
                      >
                        {['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'].map(g => (
                          <option key={g} value={g} className="bg-white dark:bg-slate-800">{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <input 
                        type="number" 
                        className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-3 py-2 text-sm text-navy dark:text-white focus:ring-2 focus:ring-navy/20 dark:focus:ring-gold/20 focus:border-navy dark:focus:border-gold outline-none transition-colors"
                        value={course.credits}
                        onChange={(e) => updateCourse(semester.id, course.id, { credits: Number(e.target.value) })}
                      />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <select 
                        className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-3 py-2 text-sm text-navy dark:text-white focus:ring-2 focus:ring-navy/20 dark:focus:ring-gold/20 focus:border-navy dark:focus:border-gold outline-none transition-colors"
                        value={course.weight}
                        onChange={(e) => updateCourse(semester.id, course.id, { weight: e.target.value as GradeWeight })}
                      >
                        <option value="Regular" className="bg-white dark:bg-slate-800">Regular (4.0)</option>
                        <option value="Honors" className="bg-white dark:bg-slate-800">Honors (4.5)</option>
                        <option value="AP/IB" className="bg-white dark:bg-slate-800">AP/IB (5.0)</option>
                      </select>
                    </div>
                    <div className="col-span-1 md:col-span-1 flex justify-end">
                      <button 
                        onClick={() => removeCourse(semester.id, course.id)}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => addCourse(semester.id)}
                className="mt-6 flex items-center gap-2 text-sm font-bold text-navy dark:text-gold hover:opacity-80 transition-colors"
              >
                <Plus size={18} />
                Add Course
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-center pt-8">
          <button 
            onClick={addSemester}
            className="bg-navy dark:bg-gold dark:text-navy text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-navy/90 dark:hover:bg-white hover:scale-105 transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            Add New Semester
          </button>
        </div>
      </div>

      <div className="mt-20 bg-gold/10 dark:bg-gold/5 rounded-3xl p-8 border border-gold/20 flex gap-6 items-start transition-colors">
        <div className="bg-gold p-3 rounded-xl text-navy">
          <AlertCircle size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-navy dark:text-gold mb-2">Pro Tip: Save Your Progress</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            GradeMaster USA automatically saves your data to your browser's local storage. You can close this tab and return anytime to update your grades without losing your progress.
          </p>
        </div>
      </div>

      <AdPlaceholder type="content" />

      {/* SEO Content Section */}
      <article className="mt-20 prose prose-slate dark:prose-invert max-w-none">
        <h2 className="text-3xl font-black text-navy dark:text-white mb-8">How to Calculate GPA with AP Classes and Honors</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              Understanding your <strong>weighted GPA</strong> is crucial for college admissions in the United States. Unlike a standard unweighted GPA, which treats every class the same, a weighted GPA gives extra credit for more challenging coursework. This is why a <strong>weighted GPA calculator for high school</strong> is an essential tool for any ambitious student.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">What is a Weighted GPA?</h3>
            <p>
              A weighted GPA is a numerical representation of your academic performance that accounts for the difficulty of your classes. In most US high schools, "Regular" classes are graded on a 4.0 scale. However, "Honors" classes often receive an additional 0.5 points, and "Advanced Placement (AP)" or "International Baccalaureate (IB)" classes receive a full 1.0 point boost.
            </p>
            
            <p>
              For example, if you earn an 'A' in a Regular English class, it counts as a 4.0. But if you earn an 'A' in AP English, it counts as a 5.0. This system encourages students to take more rigorous courses without fearing a slight dip in their GPA. If you're wondering <Link to="/guides/what-is-weighted-gpa" className="text-navy dark:text-gold font-bold underline">what is weighted GPA</Link> in more detail, check our comprehensive guide.
            </p>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">The Standard Weighting System in the US</h3>
            <p>
              While every school district might have slight variations, the most common weighting system used by our <strong>weighted GPA calculator</strong> is:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Regular Classes:</strong> A=4, B=3, C=2, D=1, F=0</li>
              <li><strong>Honors Classes:</strong> A=4.5, B=3.5, C=2.5, D=1.5, F=0</li>
              <li><strong>AP/IB Classes:</strong> A=5, B=4, C=3, D=2, F=0</li>
            </ul>

            <h3 className="text-2xl font-bold text-navy dark:text-gold mt-8">Why Your Weighted GPA Matters for College</h3>
            <p>
              College admissions officers at top universities look at both your unweighted and weighted GPA. The weighted GPA tells them that you challenged yourself with difficult material. A student with a 3.8 weighted GPA who took 5 AP classes might be viewed more favorably than a student with a 4.0 unweighted GPA who took only regular classes.
            </p>
            <p>
              Using a <Link to="/tools/gpa-goal-calculator" className="text-navy dark:text-gold font-bold underline">GPA goal calculator</Link> can help you plan your future semesters to reach the target GPA required by your dream college.
            </p>
          </div>

          <aside className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 h-fit">
            <h4 className="text-lg font-bold text-navy dark:text-white mb-6">Quick Resources</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/guides/how-to-calculate-gpa" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> How to Calculate GPA
                </Link>
              </li>
              <li>
                <Link to="/tools/final-exam-calculator" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> Final Exam Calculator
                </Link>
              </li>
              <li>
                <Link to="/tools/gpa-to-percentage" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-gold transition-colors">
                  <ChevronRight size={14} /> GPA to Percentage
                </Link>
              </li>
            </ul>
          </aside>
        </div>

        <h3 className="text-2xl font-bold text-navy dark:text-gold mt-12 mb-8">Frequently Asked Questions (FAQ)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">Does a 5.0 GPA look better than a 4.0?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Yes, in a weighted system, a 5.0 indicates you took the most rigorous classes available (AP/IB) and excelled in them.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">How do I calculate my GPA with AP classes?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Simply add 1.0 to the standard point value of your grade for any AP class before averaging your total points.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">Is Honors class weighting the same everywhere?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Most schools use a 0.5 boost for Honors, but some use 1.0. Our calculator defaults to the standard 0.5 boost.</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <h4 className="font-bold text-navy dark:text-white mb-2">Can my GPA go above 5.0?</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">In some very specific school systems with unique weighting, yes, but 5.0 is generally the maximum for AP/IB weighting.</p>
          </div>
        </div>
      </article>

      <AdPlaceholder type="content" />
    </div>
    </>
  );
};
