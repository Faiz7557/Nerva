/**
 * NERVA AI Service
 * Integrasi Google Gemini API (Free Tier) untuk fitur AI
 * Supports: N-SENSE feedback, N-GRADE assessment, N-DC quiz, AI Tutor Chat
 */
import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  CLINICAL_FEEDBACK_PROMPT,
  COMPETENCY_ASSESSMENT_PROMPT,
  DIGITAL_LITERACY_PROMPT,
  DECISION_ANALYSIS_PROMPT,
  generateFeedbackPrompt,
  generateAssessmentPrompt,
  generateTutorChatPrompt,
  generateDigitalLiteracyQuizPrompt,
} from './aiPrompts';

// Initialize Gemini client
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI = null;
let model = null;

const initializeAI = () => {
  if (!API_KEY) {
    console.warn('[NERVA AI] No API key found. AI features will use fallback mode.');
    return false;
  }
  try {
    genAI = new GoogleGenerativeAI(API_KEY);
    // Use gemini-2.0-flash for free tier — fast and capable
    model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    return true;
  } catch (error) {
    console.error('[NERVA AI] Initialization failed:', error);
    return false;
  }
};

// Check if AI is available
export const isAIAvailable = () => {
  if (!model) initializeAI();
  return !!model;
};

/**
 * Core function: Send prompt to Gemini and get response
 */
const sendToGemini = async (systemPrompt, userPrompt, options = {}) => {
  if (!model && !initializeAI()) {
    throw new Error('AI_NOT_AVAILABLE');
  }

  try {
    const chat = model.startChat({
      history: [],
      generationConfig: {
        temperature: options.temperature || 0.7,
        topK: options.topK || 40,
        topP: options.topP || 0.95,
        maxOutputTokens: options.maxTokens || 2048,
      },
    });

    const fullPrompt = `${systemPrompt}\n\n---\n\n${userPrompt}`;
    const result = await chat.sendMessage(fullPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('[NERVA AI] API call failed:', error);
    throw error;
  }
};

/**
 * Parse JSON from AI response (handles markdown code blocks)
 */
const parseJSONResponse = (text) => {
  try {
    // Try direct parse first
    return JSON.parse(text);
  } catch {
    // Try extracting from markdown code block
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1].trim());
    }
    // Try finding JSON object/array in text
    const objectMatch = text.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      return JSON.parse(objectMatch[0]);
    }
    throw new Error('Could not parse JSON from AI response');
  }
};

// ============================================================
// PUBLIC API FUNCTIONS
// ============================================================

/**
 * Generate clinical feedback for N-SENSE
 * @param {Object} sessionData - Data from the latest simulation session
 * @returns {Promise<string>} AI-generated feedback text
 */
export const generateClinicalFeedback = async (sessionData) => {
  try {
    const prompt = generateFeedbackPrompt(sessionData);
    const response = await sendToGemini(CLINICAL_FEEDBACK_PROMPT, prompt);
    return response;
  } catch (error) {
    if (error.message === 'AI_NOT_AVAILABLE') {
      return generateFallbackFeedback(sessionData);
    }
    throw error;
  }
};

/**
 * Assess competency for N-GRADE
 * @param {Array} answers - Student's assessment answers
 * @param {Object} rubric - Assessment rubric
 * @returns {Promise<Object>} Competency scores and feedback
 */
export const assessCompetency = async (answers, rubric) => {
  try {
    const prompt = generateAssessmentPrompt(answers, rubric);
    const response = await sendToGemini(COMPETENCY_ASSESSMENT_PROMPT, prompt, {
      temperature: 0.3, // More deterministic for grading
    });
    return parseJSONResponse(response);
  } catch (error) {
    if (error.message === 'AI_NOT_AVAILABLE') {
      return generateFallbackAssessment(answers);
    }
    throw error;
  }
};

/**
 * Generate digital literacy quiz for N-DC
 * @param {string} topic - Quiz topic
 * @param {string} difficulty - mudah/menengah/sulit
 * @returns {Promise<Object>} Generated quiz questions
 */
export const generateDigitalLiteracyQuiz = async (topic, difficulty = 'menengah') => {
  try {
    const prompt = generateDigitalLiteracyQuizPrompt(topic, difficulty);
    const response = await sendToGemini(DIGITAL_LITERACY_PROMPT, prompt, {
      temperature: 0.8,
    });
    return parseJSONResponse(response);
  } catch (error) {
    if (error.message === 'AI_NOT_AVAILABLE') {
      return null; // Will use mock data
    }
    throw error;
  }
};

/**
 * AI Tutor Chat for N-SENSE
 * @param {Object} context - Session context
 * @param {string} question - Student's question
 * @returns {Promise<string>} AI tutor response
 */
export const chatWithTutor = async (context, question) => {
  try {
    const prompt = generateTutorChatPrompt(context, question);
    const response = await sendToGemini(CLINICAL_FEEDBACK_PROMPT, prompt, {
      temperature: 0.7,
      maxTokens: 1024,
    });
    return response;
  } catch (error) {
    if (error.message === 'AI_NOT_AVAILABLE') {
      return 'Maaf, fitur AI Tutor sedang tidak tersedia. Pastikan API key sudah dikonfigurasi di file .env';
    }
    throw error;
  }
};

/**
 * Analyze decision patterns
 * @param {Array} decisions - Array of decision records
 * @returns {Promise<string>} Analysis text
 */
export const analyzeDecisionPattern = async (decisions) => {
  try {
    const prompt = `Analisis pola keputusan klinis berikut:\n${JSON.stringify(decisions, null, 2)}`;
    const response = await sendToGemini(DECISION_ANALYSIS_PROMPT, prompt);
    return response;
  } catch (error) {
    if (error.message === 'AI_NOT_AVAILABLE') {
      return generateFallbackDecisionAnalysis(decisions);
    }
    throw error;
  }
};

// ============================================================
// FALLBACK FUNCTIONS (when AI is not available)
// ============================================================

const generateFallbackFeedback = (sessionData) => {
  const score = sessionData.score || 0;
  const decisions = sessionData.decisions || [];
  const correctCount = decisions.filter(d => d.benar).length;
  const totalDecisions = decisions.length;
  const accuracy = totalDecisions > 0 ? Math.round((correctCount / totalDecisions) * 100) : 0;

  let performanceLevel;
  if (score >= 80) performanceLevel = 'sangat baik';
  else if (score >= 60) performanceLevel = 'baik';
  else if (score >= 40) performanceLevel = 'cukup';
  else performanceLevel = 'perlu peningkatan';

  return `📊 **RINGKASAN PERFORMA**
Skor sesi: ${score}/100 — Performa ${performanceLevel}. Akurasi keputusan: ${accuracy}% (${correctCount}/${totalDecisions} keputusan tepat).

✅ **KEKUATAN**
${score >= 60 ? '• Menunjukkan pemahaman dasar tentang prioritas tindakan keperawatan' : '• Telah menyelesaikan sesi simulasi dengan penuh usaha'}
${correctCount > 0 ? '• Mampu mengidentifikasi beberapa tindakan yang tepat untuk kondisi pasien' : '• Menunjukkan keberanian dalam mengambil keputusan klinis'}
${decisions.length >= 3 ? '• Aktif dalam melakukan asesmen dan intervensi' : '• Berusaha memberikan tindakan pada pasien'}

⚠️ **AREA PENINGKATAN**
${score < 80 ? '• Perlu meningkatkan kemampuan prioritas tindakan berdasarkan kondisi kritis pasien' : '• Tingkatkan kecepatan pengambilan keputusan tanpa mengorbankan akurasi'}
${accuracy < 70 ? '• Perkuat pemahaman tentang algoritma penanganan kegawatdaruratan' : '• Pertajam clinical reasoning untuk kasus-kasus kompleks'}
• Latih komunikasi SBAR untuk pelaporan kondisi pasien yang lebih efektif

💡 **REKOMENDASI**
1. Pelajari kembali materi triase dan prioritas ABC (Airway-Breathing-Circulation) di N-Labs
2. Ulangi simulasi dengan fokus pada urutan tindakan yang benar
3. Latih skenario emergensi di N-Rush untuk meningkatkan kecepatan decision-making

📚 **SUMBER BELAJAR**
• Materi "Triase Sistem START" di N-Labs
• SOP "Penanganan Pasien Kritis" di N-Path
• Kasus klinis serupa di N-Case

🎯 **TARGET SESI BERIKUTNYA**
Capai skor minimal ${Math.min(score + 15, 100)}/100 dengan akurasi keputusan di atas ${Math.min(accuracy + 10, 100)}%`;
};

const generateFallbackAssessment = (answers) => {
  const total = answers.length;
  const correct = answers.filter(a => a.isCorrect).length;
  const score = Math.round((correct / total) * 100);

  return {
    skorTotal: score,
    skorPerArea: {
      clinicalReasoning: Math.round(score * 0.9 + Math.random() * 10),
      emergencyDecision: Math.round(score * 0.85 + Math.random() * 15),
      patientSafety: Math.round(score * 0.95 + Math.random() * 5),
      communication: Math.round(score * 0.8 + Math.random() * 20),
      proceduralSkills: Math.round(score * 0.9 + Math.random() * 10),
      digitalLiteracy: Math.round(score * 0.85 + Math.random() * 15),
      ethics: Math.round(score * 0.9 + Math.random() * 10),
    },
    feedback: `Skor keseluruhan: ${score}/100. ${score >= 70 ? 'Performa baik!' : 'Masih perlu peningkatan di beberapa area.'}`,
    strengths: ['Menyelesaikan assessment dengan baik', 'Menunjukkan pemahaman dasar kompetensi'],
    improvements: ['Tingkatkan clinical reasoning', 'Perkuat emergency decision making'],
    recommendations: ['Latih lebih banyak kasus di N-Case', 'Ulangi materi di N-Labs'],
    learningPath: ['Mulai dari N-Labs materi kedaruratan', 'Lanjut ke N-Rush untuk latihan emergency'],
  };
};

const generateFallbackDecisionAnalysis = (decisions) => {
  const correct = decisions.filter(d => d.benar).length;
  const total = decisions.length;
  return `Dari ${total} keputusan yang diambil, ${correct} keputusan tepat (${Math.round((correct/total)*100)}%). Pola menunjukkan ${correct > total/2 ? 'pemahaman yang baik' : 'perlunya peningkatan'} dalam clinical reasoning.`;
};

export default {
  isAIAvailable,
  generateClinicalFeedback,
  assessCompetency,
  generateDigitalLiteracyQuiz,
  chatWithTutor,
  analyzeDecisionPattern,
};
