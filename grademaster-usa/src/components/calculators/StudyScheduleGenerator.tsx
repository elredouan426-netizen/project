import React, { useState, useEffect } from 'react';
import { Calendar, Clock, BookOpen, Plus, Trash2, Download, ChevronRight, AlertCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface Subject {
  id: string;
  name: string;
  priority: 'High' | 'Medium' | 'Low';
}

export const StudyScheduleGenerator = () => {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: 'Mathematics', priority: 'High' },
    { id: '2', name: 'History', priority: 'Medium' }
  ]);
  const [examDate, setExamDate] = useState<string>(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [hoursPerDay, setHoursPerDay] = useState<number>(3);
  const [schedule, setSchedule] = useState<{ date: string, tasks: { subject: string, hours: number }[] }[]>([]);

  const addSubject = () => {
    setSubjects([...subjects, { id: Math.random().toString(36).substr(2, 9), name: '', priority: 'Medium' }]);
  };

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const generateSchedule = () => {
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = Math.abs(exam.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return;

    const newSchedule = [];
    const priorityWeights = { High: 3, Medium: 2, Low: 1 };
    const totalWeight = subjects.reduce((acc, s) => acc + priorityWeights[s.priority], 0);

    for (let i = 0; i < diffDays; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);
      
      const dayTasks = subjects.map(s => ({
        subject: s.name || 'Untitled Subject',
        hours: parseFloat(((priorityWeights[s.priority] / totalWeight) * hoursPerDay).toFixed(1))
      })).filter(t => t.hours > 0);

      newSchedule.push({
        date: currentDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        tasks: dayTasks
      });
    }

    setSchedule(newSchedule);
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('study-schedule');
    if (!element) return;
    
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('My-Study-Schedule.pdf');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-navy mb-4">Study Schedule Generator</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Create a personalized study plan based on your subjects, exam date, and daily availability. Stay organized and ace your exams!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
            <h2 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-gold" />
              Plan Settings
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Exam Date</label>
                <input 
                  type="date" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Daily Study Hours</label>
                <input 
                  type="number" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-navy focus:ring-4 focus:ring-navy/10 focus:border-navy outline-none"
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                <BookOpen size={20} className="text-gold" />
                Subjects
              </h2>
              <button onClick={addSubject} className="p-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-all">
                <Plus size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {subjects.map((s) => (
                <div key={s.id} className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Subject Name"
                      className="flex-grow bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-navy outline-none"
                      value={s.name}
                      onChange={(e) => updateSubject(s.id, { name: e.target.value })}
                    />
                    <button onClick={() => removeSubject(s.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <select 
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-navy outline-none"
                    value={s.priority}
                    onChange={(e) => updateSubject(s.id, { priority: e.target.value as any })}
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={generateSchedule}
            className="w-full bg-navy text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-navy/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Clock size={20} className="text-gold" />
            Generate Plan
          </button>
        </div>

        <div className="lg:col-span-2">
          {schedule.length > 0 ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-navy">Your Study Plan</h2>
                <button onClick={handleDownloadPDF} className="flex items-center gap-2 text-sm font-bold text-navy hover:text-gold transition-colors">
                  <Download size={18} />
                  Download PDF
                </button>
              </div>
              
              <div id="study-schedule" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {schedule.map((day, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:border-gold transition-all">
                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-50">
                      <span className="text-sm font-black text-navy uppercase tracking-widest">{day.date}</span>
                      <span className="text-xs font-bold text-slate-400">{hoursPerDay} hrs total</span>
                    </div>
                    <div className="space-y-3">
                      {day.tasks.map((task, j) => (
                        <div key={j} className="flex justify-between items-center">
                          <span className="text-sm font-medium text-slate-600">{task.subject}</span>
                          <span className="text-xs font-bold bg-navy/5 text-navy px-2 py-1 rounded-md">{task.hours} hrs</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200 p-12 text-center">
              <div className="bg-slate-50 p-6 rounded-full text-slate-300 mb-6">
                <Calendar size={64} />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">No Schedule Generated</h3>
              <p className="text-slate-400 max-w-xs">Fill in your subjects and settings to generate your personalized study plan.</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gold/10 rounded-3xl p-8 border border-gold/20 flex gap-6 items-start">
        <div className="bg-gold p-3 rounded-xl text-navy">
          <AlertCircle size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-navy mb-2">Study Tip: The Pomodoro Technique</h3>
          <p className="text-slate-600 leading-relaxed">
            Break your study sessions into 25-minute intervals followed by a 5-minute break. This helps maintain focus and prevents burnout during long study sessions.
          </p>
        </div>
      </div>
    </div>
  );
};
