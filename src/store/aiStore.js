/**
 * NERVA AI Store
 * Zustand store untuk AI state management
 * Mengelola: loading states, responses, conversation history, cache
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAIStore = create(
  persist(
    (set, get) => ({
      // --- State ---
      isGenerating: false,
      lastFeedback: null,         // Last N-SENSE feedback
      lastAssessment: null,       // Last N-GRADE assessment result
      chatHistory: [],            // AI Tutor chat messages
      error: null,
      
      // Cache to avoid redundant API calls
      feedbackCache: {},          // keyed by session hash
      
      // --- Actions ---
      
      setGenerating: (value) => set({ isGenerating: value, error: null }),
      
      setError: (error) => set({ 
        error: typeof error === 'string' ? error : error?.message || 'Terjadi kesalahan pada AI service',
        isGenerating: false 
      }),

      // Store feedback result
      setFeedback: (feedback) => set({ 
        lastFeedback: feedback, 
        isGenerating: false,
        error: null 
      }),

      // Store assessment result
      setAssessment: (assessment) => set({ 
        lastAssessment: assessment, 
        isGenerating: false,
        error: null 
      }),

      // Chat management
      addChatMessage: (message) => set((state) => ({
        chatHistory: [...state.chatHistory, {
          ...message,
          id: `msg-${Date.now()}`,
          timestamp: new Date().toISOString(),
        }]
      })),

      clearChat: () => set({ chatHistory: [] }),

      // Cache management
      getCachedFeedback: (sessionHash) => {
        return get().feedbackCache[sessionHash] || null;
      },

      setCachedFeedback: (sessionHash, feedback) => set((state) => ({
        feedbackCache: {
          ...state.feedbackCache,
          [sessionHash]: {
            feedback,
            timestamp: Date.now(),
          }
        }
      })),

      // Reset
      resetAI: () => set({
        isGenerating: false,
        lastFeedback: null,
        lastAssessment: null,
        chatHistory: [],
        error: null,
      }),
    }),
    { 
      name: 'nerva-ai',
      partialize: (state) => ({
        lastFeedback: state.lastFeedback,
        lastAssessment: state.lastAssessment,
        chatHistory: state.chatHistory.slice(-20), // Keep last 20 messages
        feedbackCache: state.feedbackCache,
      }),
    }
  )
);
