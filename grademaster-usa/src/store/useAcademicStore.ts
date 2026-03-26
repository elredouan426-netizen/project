import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type GradeWeight = 'Regular' | 'Honors' | 'AP/IB';

export interface Course {
  id: string;
  name: string;
  grade: string;
  credits: number;
  weight: GradeWeight;
}

export interface Semester {
  id: string;
  name: string;
  courses: Course[];
}

interface AcademicState {
  semesters: Semester[];
  degreeCreditsRequired: number;
  degreeCreditsCompleted: number;
  
  // Actions
  addSemester: () => void;
  removeSemester: (id: string) => void;
  addCourse: (semesterId: string) => void;
  updateCourse: (semesterId: string, courseId: string, updates: Partial<Course>) => void;
  removeCourse: (semesterId: string, courseId: string) => void;
  setDegreeCredits: (required: number, completed: number) => void;
  
  // Calculations
  calculateGPA: (semesterId?: string) => number;
}

const GRADE_POINTS: Record<string, number> = {
  'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
};

const WEIGHT_BONUS: Record<GradeWeight, number> = {
  'Regular': 0,
  'Honors': 0.5,
  'AP/IB': 1.0
};

export const useAcademicStore = create<AcademicState>()(
  persist(
    (set, get) => ({
      semesters: [
        {
          id: '1',
          name: 'Semester 1',
          courses: [{ id: '1-1', name: '', grade: 'A', credits: 3, weight: 'Regular' }]
        }
      ],
      degreeCreditsRequired: 120,
      degreeCreditsCompleted: 0,

      addSemester: () => set((state) => ({
        semesters: [
          ...state.semesters,
          {
            id: Math.random().toString(36).substr(2, 9),
            name: `Semester ${state.semesters.length + 1}`,
            courses: []
          }
        ]
      })),

      removeSemester: (id) => set((state) => ({
        semesters: state.semesters.filter(s => s.id !== id)
      })),

      addCourse: (semesterId) => set((state) => ({
        semesters: state.semesters.map(s => 
          s.id === semesterId 
            ? { ...s, courses: [...s.courses, { id: Math.random().toString(36).substr(2, 9), name: '', grade: 'A', credits: 3, weight: 'Regular' }] }
            : s
        )
      })),

      updateCourse: (semesterId, courseId, updates) => set((state) => ({
        semesters: state.semesters.map(s => 
          s.id === semesterId 
            ? { ...s, courses: s.courses.map(c => c.id === courseId ? { ...c, ...updates } : c) }
            : s
        )
      })),

      removeCourse: (semesterId, courseId) => set((state) => ({
        semesters: state.semesters.map(s => 
          s.id === semesterId 
            ? { ...s, courses: s.courses.filter(c => c.id !== courseId) }
            : s
        )
      })),

      setDegreeCredits: (required, completed) => set({ degreeCreditsRequired: required, degreeCreditsCompleted: completed }),

      calculateGPA: (semesterId) => {
        const state = get();
        let totalPoints = 0;
        let totalCredits = 0;

        const targetSemesters = semesterId 
          ? state.semesters.filter(s => s.id === semesterId)
          : state.semesters;

        targetSemesters.forEach(sem => {
          sem.courses.forEach(course => {
            const basePoints = GRADE_POINTS[course.grade] || 0;
            const bonus = WEIGHT_BONUS[course.weight];
            totalPoints += (basePoints + bonus) * course.credits;
            totalCredits += course.credits;
          });
        });

        return totalCredits === 0 ? 0 : parseFloat((totalPoints / totalCredits).toFixed(2));
      }
    }),
    {
      name: 'grademaster-storage',
    }
  )
);
