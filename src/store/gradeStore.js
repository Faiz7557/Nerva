import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { assessmentHistory as mockHistory } from '../data/mockAssessment';

export const useGradeStore = create(
  persist(
    (set, get) => ({
      competencyScores: {
        clinicalReasoning: 75,
        emergencyDecision: 68,
        patientSafety: 78,
        communication: 64,
        proceduralSkills: 72,
        digitalLiteracy: 62,
        ethics: 79,
      },
      assessmentHistory: [...mockHistory],
      currentAssessment: null,
      certificateEligible: false,

      startAssessment: () => set({
        currentAssessment: {
          answers: [],
          startTime: Date.now(),
          endTime: null,
          currentIndex: 0,
        },
      }),

      submitAnswer: (questionId, answerId, isCorrect, area, points) => set((state) => {
        if (!state.currentAssessment) return state;
        return {
          currentAssessment: {
            ...state.currentAssessment,
            answers: [
              ...state.currentAssessment.answers,
              { questionId, answerId, isCorrect, area, points, timestamp: Date.now() },
            ],
            currentIndex: state.currentAssessment.currentIndex + 1,
          },
        };
      }),

      completeAssessment: () => set((state) => {
        if (!state.currentAssessment) return state;
        const { answers, startTime } = state.currentAssessment;

        // Calculate scores per area
        const areaScores = {};
        const areaQuestions = {};
        answers.forEach(a => {
          if (!areaScores[a.area]) { areaScores[a.area] = 0; areaQuestions[a.area] = 0; }
          areaQuestions[a.area]++;
          if (a.isCorrect) areaScores[a.area] += a.points;
        });

        // Normalize to 0-100 per area
        const skorPerArea = {};
        Object.keys(areaScores).forEach(area => {
          const maxPoints = answers.filter(a => a.area === area).reduce((sum, a) => sum + a.points, 0);
          skorPerArea[area] = maxPoints > 0 ? Math.round((areaScores[area] / maxPoints) * 100) : 0;
        });

        // Fill missing areas from existing scores
        const allAreas = ['clinicalReasoning', 'emergencyDecision', 'patientSafety', 'communication', 'proceduralSkills', 'digitalLiteracy', 'ethics'];
        allAreas.forEach(area => {
          if (!(area in skorPerArea)) {
            skorPerArea[area] = state.competencyScores[area] || 0;
          }
        });

        const skorTotal = Math.round(
          Object.values(skorPerArea).reduce((sum, s) => sum + s, 0) / allAreas.length
        );

        const duration = Math.round((Date.now() - startTime) / 60000);

        const result = {
          id: `ah-${Date.now()}`,
          tanggal: new Date().toISOString().split('T')[0],
          skorTotal,
          durasi: duration,
          skorPerArea,
        };

        const eligible = Object.values(skorPerArea).every(s => s >= 70);

        return {
          currentAssessment: { ...state.currentAssessment, endTime: Date.now() },
          competencyScores: { ...state.competencyScores, ...skorPerArea },
          assessmentHistory: [...state.assessmentHistory, result],
          certificateEligible: eligible,
        };
      }),

      getLatestResult: () => {
        const history = get().assessmentHistory;
        return history.length > 0 ? history[history.length - 1] : null;
      },

      resetAssessment: () => set({ currentAssessment: null }),
    }),
    { name: 'nerva-grade' }
  )
);
