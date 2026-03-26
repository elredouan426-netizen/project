import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, HelpCircle, GraduationCap, ChevronRight, Award, TrendingUp, Info } from 'lucide-react';
import { SEO } from '../components/layout/SEO';
import { AdPlaceholder } from '../components/layout/Layout';

export const Article = ({ title, description, content, faq }: { title: string, description: string, content: React.ReactNode, faq?: { q: string, a: string }[] }) => {
  const schema = faq ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  } : undefined;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <SEO title={title} description={description} schema={schema} />
      <AdPlaceholder type="banner" />
      <article className="mt-12">
      <div className="mb-12">
        <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-xs mb-4">
          <BookOpen size={14} />
          Academic Resource
        </div>
        <h1 className="text-5xl font-black text-navy dark:text-white leading-tight mb-8">{title}</h1>
        <div className="h-2 w-32 bg-gold rounded-full"></div>
      </div>

      <div className="prose prose-slate dark:prose-invert prose-lg max-w-none text-slate-600 dark:text-slate-400 leading-relaxed mb-16">
        {content}
      </div>

      {faq && (
        <section className="bg-white dark:bg-slate-800 p-12 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-700 mb-16">
          <h2 className="text-3xl font-bold text-navy dark:text-white mb-12 flex items-center gap-4">
            <HelpCircle size={32} className="text-gold" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-12">
            {faq.map((item, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-xl font-bold text-navy dark:text-white">{item.q}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <AdPlaceholder type="content" />

      <div className="bg-navy dark:bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-bold">Ready to calculate your GPA?</h3>
          <p className="text-white/70">Use our free tools to track your academic progress today.</p>
        </div>
        <Link to="/tools/weighted-gpa-calculator" className="bg-gold text-navy px-8 py-4 rounded-full font-bold shadow-lg hover:bg-white hover:scale-105 transition-all flex items-center gap-2 whitespace-nowrap">
          Go to Calculator
          <ChevronRight size={20} />
        </Link>
      </div>
    </article>
    <AdPlaceholder type="content" />
    </div>
  );
};

export const HowToCalculateGPA = () => (
  <Article 
    title="How to Calculate GPA: A Step-by-Step Guide for US Students"
    description="Learn exactly how to calculate your high school or college GPA. We explain the 4.0 scale, quality points, and weighted GPA calculations."
    content={
      <div className="space-y-8">
        <p>Calculating your Grade Point Average (GPA) is a fundamental skill for every high school and college student in the United States. Your GPA is a numerical representation of your academic performance, typically on a 4.0 scale. Understanding <strong>how to calculate GPA</strong> is the first step toward academic success.</p>
        
        <h2 className="text-2xl font-bold text-navy dark:text-gold">Step 1: Assign Point Values to Your Grades</h2>
        <p>In most US schools, letter grades correspond to specific point values. This is known as the <strong>unweighted GPA scale</strong>:</p>
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <ul className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center font-bold">
            <li className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm">A = 4.0</li>
            <li className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm">B = 3.0</li>
            <li className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm">C = 2.0</li>
            <li className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm">D = 1.0</li>
            <li className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm">F = 0.0</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">Step 2: Multiply Points by Credits</h2>
        <p>For each course, multiply the grade point value by the number of credits (or units) the course is worth. This gives you "Quality Points." For example, an A in a 3-credit course equals 12 quality points. If you're taking AP classes, you might want to use our <Link to="/tools/weighted-gpa-calculator" className="text-navy dark:text-gold font-bold underline">weighted GPA calculator</Link> for more accuracy.</p>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">Step 3: Total Your Points and Credits</h2>
        <p>Add up all the quality points from all your courses. Then, add up all the credits you've attempted. This total will be used to find your final average.</p>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">Step 4: Divide Total Points by Total Credits</h2>
        <p>Divide your total quality points by your total credits. The result is your GPA! <br/>
        <code>GPA = Total Quality Points / Total Credits Attempted</code></p>
      </div>
    }
    faq={[
      { q: "What is a good GPA in the US?", a: "A 'good' GPA depends on your goals. For many colleges, a 3.0 is considered the minimum for competitive entry, while top-tier universities often look for 3.5 or higher." },
      { q: "Does an A- count the same as an A?", a: "In many schools, an A- is worth 3.7 points, while an A is worth 4.0. Check your school's specific grading policy." },
      { q: "How do AP classes affect my GPA?", a: "AP classes are usually 'weighted,' meaning an A is worth 5.0 points instead of 4.0. This can significantly boost your overall average." }
    ]}
  />
);

export const WhatIsWeightedGPA = () => (
  <Article 
    title="What is Weighted GPA? AP, Honors, and IB Explained"
    description="Discover what is weighted GPA and how it differs from unweighted GPA. Learn how AP and Honors classes boost your score."
    content={
      <div className="space-y-8">
        <p>A weighted GPA is a calculation that takes the difficulty of your courses into account. Unlike an unweighted GPA, which treats every class the same, a weighted GPA gives extra points for challenging coursework like Honors, AP (Advanced Placement), or IB (International Baccalaureate) classes. But <strong>what is weighted GPA</strong> exactly and why do colleges care?</p>
        
        <h2 className="text-2xl font-bold text-navy dark:text-gold">How Weighting Works</h2>
        <p>Typically, schools add a "bonus" to the standard 4.0 scale to reward students for taking more difficult classes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Regular Courses:</strong> 4.0 Scale (A = 4.0)</li>
          <li><strong>Honors Courses:</strong> 4.5 Scale (A = 4.5)</li>
          <li><strong>AP/IB Courses:</strong> 5.0 Scale (A = 5.0)</li>
        </ul>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">Why Does Weighted GPA Matter?</h2>
        <p>College admissions officers use weighted GPAs to see if students are challenging themselves. A student with a 3.8 weighted GPA who took all AP classes might be viewed more favorably than a student with a 4.0 unweighted GPA who took only regular classes. It demonstrates academic rigor and preparation for college-level work.</p>
        
        <p>You can see how your classes affect your score using our <Link to="/tools/weighted-gpa-calculator" className="text-navy dark:text-gold font-bold underline">weighted GPA calculator high school</Link> tool.</p>
      </div>
    }
    faq={[
      { q: "Can a weighted GPA be higher than 4.0?", a: "Yes! If you take Honors or AP classes and perform well, your weighted GPA can reach 4.5 or even 5.0." },
      { q: "Do colleges look at weighted or unweighted GPA?", a: "Most colleges look at both. They want to see your raw performance (unweighted) and the rigor of your schedule (weighted)." }
    ]}
  />
);

export const USGPAScaleExplained = () => (
  <Article 
    title="US GPA Scale Explained: 4.0, Weighted, and Percentages"
    description="A complete guide to the US GPA scale. Learn how letter grades convert to points and how different schools use different scales."
    content={
      <div className="space-y-8">
        <p>The <strong>US GPA scale explained</strong> simply: it is a way to standardize academic performance across different schools and states. While most schools use a 4.0 scale, the way they calculate it can vary significantly.</p>
        
        <h2 className="text-2xl font-bold text-navy dark:text-gold">The Standard 4.0 Scale</h2>
        <p>The most common scale in the United States is the 4.0 scale, where an 'A' is worth 4 points and an 'F' is worth 0 points. Many schools also use "plus" and "minus" grades (like B+ or A-), which add or subtract 0.3 points from the base grade.</p>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">GPA to Percentage Conversion</h2>
        <p>Sometimes you need to know how your GPA translates to a percentage. While there is no universal formula, a common conversion is:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>4.0 = 95-100%</li>
          <li>3.0 = 85-89%</li>
          <li>2.0 = 75-79%</li>
        </ul>
        <p>Check out our <Link to="/tools/gpa-to-percentage" className="text-navy dark:text-gold font-bold underline">GPA to Percentage Converter</Link> for a more detailed breakdown.</p>
      </div>
    }
    faq={[
      { q: "What is the highest possible GPA?", a: "On an unweighted scale, it's 4.0. On a weighted scale, it can be 5.0 or even higher depending on the school's policy." },
      { q: "Is a 3.5 GPA good?", a: "Yes, a 3.5 GPA is generally considered very good and is equivalent to an 'A-' average." }
    ]}
  />
);

export const HowToImproveGPA = () => (
  <Article 
    title="How to Improve Your GPA: 5 Proven Strategies"
    description="Struggling with your grades? Learn how to improve your GPA quickly with these effective study tips and academic strategies."
    content={
      <div className="space-y-8">
        <p>If your current grades aren't where you want them to be, don't panic. Learning <strong>how to improve your GPA</strong> is a process that requires discipline and the right tools. Whether you're in high school or college, these strategies can help you see results in a single semester.</p>
        
        <h2 className="text-2xl font-bold text-navy dark:text-gold">1. Use a GPA Goal Calculator</h2>
        <p>The first step is knowing exactly what grades you need to reach your target. Our <Link to="/tools/gpa-goal-calculator" className="text-navy dark:text-gold font-bold underline">GPA Goal Calculator</Link> can tell you the average grade you need in your remaining classes to hit your goal.</p>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">2. Prioritize High-Weight Classes</h2>
        <p>Focus your energy on classes that carry more credits or have a higher weight (like AP classes). Improving a grade in a 4-credit class will have a bigger impact than a 1-credit class.</p>

        <h2 className="text-2xl font-bold text-navy dark:text-gold">3. Master Your Finals</h2>
        <p>Final exams often account for 20-30% of your grade. Use our <Link to="/tools/final-exam-calculator" className="text-navy dark:text-gold font-bold underline">Final Exam Grade Calculator</Link> to stay on top of your required scores.</p>
      </div>
    }
    faq={[
      { q: "Can I raise my GPA in one semester?", a: "Yes, but the impact depends on how many total credits you have. If you're early in your academic career, one good semester can make a huge difference." },
      { q: "Should I retake a class?", a: "If your school allows grade replacement, retaking a class where you earned a 'D' or 'F' is the fastest way to boost your GPA." }
    ]}
  />
);
