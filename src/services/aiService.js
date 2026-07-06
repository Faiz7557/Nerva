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
  ASK_NERIX_PROMPT,
  GENERATE_CASE_PROMPT,
  generateFeedbackPrompt,
  generateAssessmentPrompt,
  generateTutorChatPrompt,
  generateDigitalLiteracyQuizPrompt,
  generateAskNerixPrompt,
  generateCasePrompt,
} from './aiPrompts';

let genAI = null;
let model = null;

const getApiKey = () => {
  return localStorage.getItem('nerva_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
};

const getModelName = () => {
  return localStorage.getItem('nerva_gemini_model') || 'gemini-2.0-flash';
};

const initializeAI = () => {
  const key = getApiKey();
  if (!key) {
    genAI = null;
    model = null;
    return false;
  }
  try {
    genAI = new GoogleGenerativeAI(key);
    model = genAI.getGenerativeModel({ model: getModelName() });
    return true;
  } catch (error) {
    console.error('[NERVA AI] Initialization failed:', error);
    genAI = null;
    model = null;
    return false;
  }
};

export const saveAIConfig = (key, modelName) => {
  if (key) localStorage.setItem('nerva_gemini_api_key', key);
  else localStorage.removeItem('nerva_gemini_api_key');
  
  if (modelName) localStorage.setItem('nerva_gemini_model', modelName);
  
  // Re-initialize
  initializeAI();
  // Trigger update event
  window.dispatchEvent(new CustomEvent('nerva_ai_config_updated'));
};

export const getAIConfig = () => {
  return {
    apiKey: getApiKey(),
    modelName: getModelName(),
    isOnline: initializeAI(),
  };
};

// Check if AI is available
export const isAIAvailable = () => {
  return initializeAI();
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
• SOP "Penanganan Pasien Kritis" di N-Labs
• Kasus klinis serupa di N-Smart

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
    recommendations: ['Latih lebih banyak kasus di N-Smart', 'Ulangi materi di N-Labs'],
    learningPath: ['Mulai dari N-Labs materi kedaruratan', 'Lanjut ke N-Rush untuk latihan emergency'],
  };
};

const generateFallbackDecisionAnalysis = (decisions) => {
  const correct = decisions.filter(d => d.benar).length;
  const total = decisions.length;
  return `Dari ${total} keputusan yang diambil, ${correct} keputusan tepat (${Math.round((correct/total)*100)}%). Pola menunjukkan ${correct > total/2 ? 'pemahaman yang baik' : 'perlunya peningkatan'} dalam clinical reasoning.`;
};

// Fallback search algorithm mapping when Gemini is not configured/offline
const generateFallbackAskNerix = (query, availableMaterials) => {
  const q = query.toLowerCase();
  
  // Keyword mapping to find best matching materials
  const matched = availableMaterials.filter(m => {
    const titleMatch = m.judul.toLowerCase().includes(q) || 
                       m.judul.toLowerCase().split(' ').some(word => word.length > 3 && q.includes(word));
    const catMatch = m.kategori.toLowerCase().includes(q);
    const summaryMatch = m.ringkasan.toLowerCase().includes(q);
    return titleMatch || catMatch || summaryMatch;
  }).map(m => m.id).slice(0, 2);

  return {
    rekomendasiId: matched,
    alasan: `[Mode Offline] Menampilkan materi yang cocok secara teks dengan kata kunci pencarian Anda: "${query}".`,
    tindakanAwal: matched.length > 0 
      ? `Pelajari protokol penanganan untuk "${availableMaterials.find(m => m.id === matched[0]).judul}" sebagai tindakan keperawatan awal.`
      : "Silakan masukkan kata kunci klinis atau keluhan pasien yang berbeda untuk mendapatkan rekomendasi."
  };
};

export const askNerix = async (query, availableMaterials) => {
  try {
    const prompt = generateAskNerixPrompt(query, availableMaterials);
    const response = await sendToGemini(ASK_NERIX_PROMPT, prompt, {
      temperature: 0.3, // Lebih rendah agar lebih deterministik
    });
    return parseJSONResponse(response);
  } catch (error) {
    // If offline or no API key, fallback to local match
    return generateFallbackAskNerix(query, availableMaterials);
  }
};

// Fallback search algorithm mapping when Gemini is not configured/offline
const generateFallbackClinicalCase = (category, difficulty) => {
  const fallbackDatabase = {
    'Kedaruratan': {
      judul: 'Penanganan Trauma Dada Akselerasi',
      vital: { TD: "95/55 mmHg", RR: "26x/menit", SpO2: "91%", nadi: "115x/menit", suhu: "36.9°C" },
      pasien: { nama: "Tn. Doni", usia: 32, keluhan: "Nyeri dada hebat dan sesak napas setelah benturan setir mobil", riwayat: "Tidak ada" },
      langkah: [
        {
          id: "l1",
          pertanyaan: "Pasien mengeluh sesak napas berat dan ada jejas di dada kanan. Suara napas dada kanan menurun. Apa tindakan pertama?",
          pilihan: [
            { id: "a", teks: "Posisikan semi-fowler dan berikan O2 masker 8-10 L/mnt", benar: true, feedback: "Tepat! Posisikan semi-fowler membantu ekspansi paru dan suplai oksigen konsentrasi tinggi via non-rebreathing mask sangat penting untuk hipoksia berat." },
            { id: "b", teks: "Lakukan rontgen dada portable segera", benar: false, feedback: "Rontgen dada penting, tapi stabilisasi napas dan oksigenasi jauh lebih mendesak." },
            { id: "c", teks: "Berikan obat antinyeri ketorolac IV", benar: false, feedback: "Analgesik dibutuhkan nanti, prioritas utama saat ini adalah kelancaran jalan napas dan oksigenasi." },
            { id: "d", teks: "Rujuk ke RS tipe A terdekat", benar: false, feedback: "Merujuk pasien tidak stabil tanpa resusitasi awal sangat berbahaya bagi keselamatan pasien." }
          ],
          kondisiSetelah: { SpO2: "94%", RR: "22x/menit", pesan: "Setelah pemberian oksigen dan posisi semi-fowler, saturasi naik dan sesak berkurang." }
        }
      ]
    },
    'Medikal': {
      judul: 'Krisis Hipertensi Emergensi',
      vital: { TD: "210/120 mmHg", RR: "22x/menit", SpO2: "96%", nadi: "98x/menit", suhu: "36.7°C" },
      pasien: { nama: "Ny. Tina", usia: 54, keluhan: "Sakit kepala hebat disertai pandangan kabur dan mual", riwayat: "Hipertensi tidak terkontrol 5 tahun" },
      langkah: [
        {
          id: "l1",
          pertanyaan: "Tekanan darah Ny. Tina sangat tinggi (210/120 mmHg) disertai keluhan neurologis (pandangan kabur). Prioritas keperawatan?",
          pilihan: [
            { id: "a", teks: "Baringkan pasien di tempat tidur tenang, batasi stimulasi, siapkan akses IV", benar: true, feedback: "Tepat! Istirahat baring (bed rest) di ruangan tenang mengurangi stimulasi simpatis yang menaikkan TD. Akses IV penting untuk pemberian antihipertensi parenteral." },
            { id: "b", teks: "Berikan minum air hangat sebanyak-banyaknya", benar: false, feedback: "Cairan berlebih berisiko memperberat edema otak atau edema paru pada krisis hipertensi." },
            { id: "c", teks: "Minta pasien jalan-jalan agar darah mengalir lancar", benar: false, feedback: "Aktivitas fisik berisiko memicu pecahnya pembuluh darah otak (Stroke hemoragik)." },
            { id: "d", teks: "Berikan double dosis obat hipertensi oral sendiri", benar: false, feedback: "Pemberian obat hipertensi oral dosis tinggi secara sembarangan dapat menurunkan TD terlalu drastis yang memicu iskemia serebral." }
          ],
          kondisiSetelah: { SpO2: "97%", RR: "18x/menit", pesan: "Kondisi Ny. Tina stabil di bed. Tim medis menyiapkan titrasi obat antihipertensi IV." }
        }
      ]
    }
  };

  const selectedCase = fallbackDatabase[category] || fallbackDatabase['Kedaruratan'];

  return {
    judul: `[Offline] ${selectedCase.judul}`,
    kategori: category,
    tingkat: difficulty,
    pasien: selectedCase.pasien,
    langkah: selectedCase.langkah
  };
};

export const generateClinicalCase = async (category, difficulty) => {
  try {
    const prompt = generateCasePrompt(category, difficulty);
    const response = await sendToGemini(GENERATE_CASE_PROMPT, prompt, {
      temperature: 0.8,
    });
    return parseJSONResponse(response);
  } catch (error) {
    // If offline or error, return fallback case
    return generateFallbackClinicalCase(category, difficulty);
  }
};

export default {
  isAIAvailable,
  generateClinicalFeedback,
  assessCompetency,
  generateDigitalLiteracyQuiz,
  chatWithTutor,
  analyzeDecisionPattern,
  askNerix,
  generateClinicalCase,
  saveAIConfig,
  getAIConfig,
};
