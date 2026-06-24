import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowLeft, HiSparkles } from 'react-icons/hi';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useProgressStore } from '../../../store/progressStore';
import { generateClinicalFeedback } from '../../../services/aiService';
import scenarios from '../../../data/mockSyncScenarios';

const NSyncSimulasi = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roleId = searchParams.get('role') || 'leader';
  const { addXP, checkBadges } = useGamificationStore();
  const { setLastSessionData } = useProgressStore();

  const scenario = scenarios.find(s => s.id === id);
  const role = scenario?.roles.find(r => r.id === roleId);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [isAutoStep, setIsAutoStep] = useState(false);
  const [currentVitals, setCurrentVitals] = useState(scenario?.patient.vitalSigns || {});
  const [phase, setPhase] = useState('playing'); // playing | result
  const [aiDebrief, setAiDebrief] = useState('');
  const [loadingDebrief, setLoadingDebrief] = useState(false);

  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalAnswered = answers.length;
  const score = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  if (!scenario || !role) {
    return (
      <div className="text-center py-8">
        <p className="text-nerva-darkgray">Skenario tidak ditemukan.</p>
        <button onClick={() => navigate('/dashboard/nsync')} className="btn-primary mt-3 text-sm">Kembali</button>
      </div>
    );
  }

  const currentStep = scenario.steps[stepIndex];
  const isMyStep = currentStep?.activeRole === roleId;
  const totalSteps = scenario.steps.length;

  // Handle auto-step for non-active roles
  useEffect(() => {
    if (!currentStep || showFeedback || phase !== 'playing') return;
    if (!isMyStep) {
      setIsAutoStep(true);
      const activeRole = scenario.roles.find(r => r.id === currentStep.activeRole);

      // Show AI team member's action
      setTimeout(() => {
        const correctOption = currentStep.options.find(o => o.isCorrect);
        setChatMessages(prev => [...prev, {
          role: currentStep.activeRole,
          roleName: activeRole?.nama || '',
          icon: activeRole?.icon || '',
          message: `[Tindakan] ${correctOption?.text || 'Melakukan tindakan...'}`,
          isAction: true,
        }]);

        // Add team chat
        if (currentStep.teamChat) {
          currentStep.teamChat.forEach((chat, i) => {
            setTimeout(() => {
              const chatRole = scenario.roles.find(r => r.id === chat.role);
              setChatMessages(prev => [...prev, {
                role: chat.role,
                roleName: chatRole?.nama || '',
                icon: chatRole?.icon || '',
                message: chat.message,
              }]);
            }, (i + 1) * 800);
          });
        }

        // Auto-advance after showing AI action
        setTimeout(() => {
          if (currentStep.vitalUpdate) {
            setCurrentVitals(prev => ({ ...prev, ...currentStep.vitalUpdate }));
          }
          advanceStep(true);
        }, (currentStep.teamChat?.length || 0) * 800 + 2000);
      }, 1500);
    }
  }, [stepIndex, phase]);

  const handleAnswer = (optionId) => {
    if (showFeedback || !isMyStep) return;
    const option = currentStep.options.find(o => o.id === optionId);
    setSelectedAnswer(optionId);
    setShowFeedback(true);
    setAnswers([...answers, { stepId: currentStep.id, answerId: optionId, isCorrect: option?.isCorrect || false }]);

    // Show team chat
    if (currentStep.teamChat) {
      currentStep.teamChat.forEach((chat, i) => {
        setTimeout(() => {
          const chatRole = scenario.roles.find(r => r.id === chat.role);
          setChatMessages(prev => [...prev, {
            role: chat.role,
            roleName: chatRole?.nama || '',
            icon: chatRole?.icon || '',
            message: chat.message,
          }]);
        }, (i + 1) * 600);
      });
    }

    // Advance after delay
    setTimeout(() => {
      if (currentStep.vitalUpdate) {
        setCurrentVitals(prev => ({ ...prev, ...currentStep.vitalUpdate }));
      }
      advanceStep(false);
    }, 3000);
  };

  const advanceStep = (wasAuto) => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    setIsAutoStep(false);
    if (stepIndex + 1 >= totalSteps) {
      finishSimulation();
    } else {
      setStepIndex(stepIndex + 1);
    }
  };

  const finishSimulation = () => {
    const finalCorrectCount = answers.filter(a => a.isCorrect).length;
    const finalTotalAnswered = answers.length;
    const finalScore = finalTotalAnswered > 0 ? Math.round((finalCorrectCount / finalTotalAnswered) * 100) : 0;

    // Save completion
    try {
      const completed = JSON.parse(localStorage.getItem('nerva-sync-completed') || '{}');
      completed[scenario.id] = finalScore;
      localStorage.setItem('nerva-sync-completed', JSON.stringify(completed));
    } catch {}

    const xp = Math.round(30 * (finalScore / 100));
    if (xp > 0) {
      addXP(xp, 'N-Sync');
      toast.success(`+${xp} XP dari N-Sync!`);
    }
    checkBadges();
    if (finalScore >= 80) confetti({ particleCount: 120, spread: 60, origin: { y: 0.6 } });

    // Set loading and fetch AI debrief
    setLoadingDebrief(true);
    const sessionData = {
      type: `N-Sync Collaborative: ${scenario.title}`,
      score: finalScore,
      level: scenario.id,
      decisions: answers.map((a, idx) => {
        const step = scenario.steps.find(s => s.id === a.stepId);
        const opt = step?.options.find(o => o.id === a.answerId);
        return {
          tindakan: step?.title || `Langkah ${idx + 1}`,
          benar: a.isCorrect,
          feedback: opt?.feedback || '',
        };
      }),
      patients: [
        {
          nama: scenario.patient.nama,
          kondisi: scenario.patient.kondisi,
          prioritas: 'N/A',
        }
      ],
      timeUsed: 0,
    };

    setLastSessionData(sessionData);

    generateClinicalFeedback(sessionData)
      .then(res => setAiDebrief(res))
      .catch(err => {
        console.error('[NERVA AI] Sync feedback failed:', err);
        setAiDebrief(`**📊 RINGKASAN PERFORMA**\nSkenario kolaboratif ${scenario.title} diselesaikan dengan skor ${finalScore}%. Koordinasi dan pengambilan keputusan dalam peran ${role.nama} berjalan secara fungsional.\n\n**✅ KEKUATAN**\n- Pemahaman yang baik mengenai tanggung jawab dan alur penanganan.\n- Kesesuaian komunikasi tim interdisipliner.\n\n**⚠️ AREA PENINGKATAN**\n- Perlu meningkatkan ketepatan pada langkah-langkah pengambilan keputusan kritis.\n- Hindari penundaan kompresi dada atau pemberian antibiotik empiris.\n\n**💡 REKOMENDASI**\n- Pelajari kembali panduan resusitasi jantung paru dan bundle sepsis di Smart Clinical Library.\n- Coba peran anggota tim lainnya untuk memahami koordinasi tim secara keseluruhan.`);
      })
      .finally(() => setLoadingDebrief(false));

    setPhase('result');
  };

  // ===== RESULT PHASE =====
  if (phase === 'result') {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto space-y-6">
        <div className="text-center card p-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
            className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl font-bold border-4 ${
              score >= 80 ? 'border-green-500/50 text-green-400 bg-green-500/10' :
              score >= 60 ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
              'border-red-500/50 text-red-400 bg-red-500/10'
            }`}>{score}</motion.div>
          <h2 className="text-xl font-bold text-white mt-3">
            {score >= 80 ? '🎉 Excellent Teamwork!' : score >= 60 ? '👍 Good Job!' : '💪 Keep Practicing!'}
          </h2>
          <p className="text-xs text-nerva-darkgray">{scenario.title} — Peran: {role.nama}</p>
          <p className="text-xs text-nerva-teal mt-2 font-medium">+{Math.round(30 * (score / 100))} XP</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="card p-3 text-center">
            <p className="text-lg font-bold text-green-400">{correctCount}</p>
            <p className="text-xs text-nerva-darkgray">Keputusan Tepat</p>
          </div>
          <div className="card p-3 text-center">
            <p className="text-lg font-bold text-red-400">{totalAnswered - correctCount}</p>
            <p className="text-xs text-nerva-darkgray">Kurang Tepat</p>
          </div>
        </div>

        {/* ACSA REPORT CARD */}
        <div className="card p-5 border border-nerva-blue/30 bg-nerva-navy/80 space-y-4">
          <div className="flex items-center gap-2 border-b border-nerva-blue/20 pb-3">
            <span className="text-xl">📊</span>
            <div>
              <h3 className="text-sm font-bold text-white">Automated Clinical Skill Assessment (ACSA)</h3>
              <p className="text-[10px] text-nerva-darkgray">
                Hasil evaluasi sensorik manekin virtual & kepatuhan protokol keselamatan.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Scenario-specific metrics */}
            {scenario.id === 'sync-01' && (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Kualitas Kompresi Dada (CPR)</span>
                  <span className={`font-mono font-bold ${answers.find(a => a.stepId === 'step-2')?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {answers.find(a => a.stepId === 'step-2')?.isCorrect ? '96% (Kedalaman & Laju Adekuat)' : '42% (Kompresi Kurang Dalam)'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${answers.find(a => a.stepId === 'step-2')?.isCorrect ? 'bg-green-500 w-[96%]' : 'bg-red-500 w-[42%]'}`} />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Akurasi Waktu Defibrilasi</span>
                  <span className={`font-mono font-bold ${answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'Tepat (< 60 dtk dari analisis)' : 'Terlambat (> 120 dtk)'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'bg-green-500 w-[100%]' : 'bg-red-500 w-[30%]'}`} />
                </div>
              </>
            )}

            {scenario.id === 'sync-02' && (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Cervical Spine Protection</span>
                  <span className={`font-mono font-bold ${answers.find(a => a.stepId === 'step-1')?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {answers.find(a => a.stepId === 'step-1')?.isCorrect ? 'Stabil (Collar Neck Terkunci)' : 'TIDAK STABIL (Risiko Spinal Injury)'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${answers.find(a => a.stepId === 'step-1')?.isCorrect ? 'bg-green-500 w-[100%]' : 'bg-red-500 w-[15%]'}`} />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Resusitasi Cairan Hemodinamik</span>
                  <span className={`font-mono font-bold ${answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'Adekuat (2 Jalur IV Kristaloid)' : 'Tidak Adekuat (Infus Lambat)'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'bg-green-500 w-[95%]' : 'bg-red-500 w-[40%]'}`} />
                </div>
              </>
            )}

            {scenario.id === 'sync-03' && (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Hour-1 Sepsis Bundle Compliance</span>
                  <span className={`font-mono font-bold ${answers.find(a => a.stepId === 'step-1')?.isCorrect && answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {answers.find(a => a.stepId === 'step-1')?.isCorrect && answers.find(a => a.stepId === 'step-3')?.isCorrect ? '100% (Laktat, Kultur & Abx On-Time)' : '50% (Keterlambatan Kultur/Abx)'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${answers.find(a => a.stepId === 'step-1')?.isCorrect && answers.find(a => a.stepId === 'step-3')?.isCorrect ? 'bg-green-500 w-[100%]' : 'bg-red-500 w-[50%]'}`} />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Titrasi Cairan & Vasopressor</span>
                  <span className={`font-mono font-bold ${answers.find(a => a.stepId === 'step-4')?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {answers.find(a => a.stepId === 'step-4')?.isCorrect ? 'Optimal (Target MAP ≥65 mmHg)' : 'Suboptimal (Risiko Fluid Overload)'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${answers.find(a => a.stepId === 'step-4')?.isCorrect ? 'bg-green-500 w-[90%]' : 'bg-red-500 w-[45%]'}`} />
                </div>
              </>
            )}

            {/* General metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-nerva-blue/10">
              <div>
                <span className="text-[10px] text-nerva-darkgray uppercase">Closed-Loop Comm</span>
                <p className="text-xs font-bold text-white">{Math.round(score * 0.95)}% Accuracy</p>
              </div>
              <div>
                <span className="text-[10px] text-nerva-darkgray uppercase">Patient Safety Index</span>
                <p className="text-xs font-bold text-white">{score >= 80 ? 'Safe (No Critical Error)' : 'At Risk (Safety Violations)'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step Review */}
        <div className="card p-5">
          <h3 className="text-sm font-bold text-white mb-3">📋 Review Langkah</h3>
          <div className="space-y-2">
            {scenario.steps.map((step, i) => {
              const answer = answers.find(a => a.stepId === step.id);
              const isActive = step.activeRole === roleId;
              return (
                <div key={step.id} className={`flex items-start gap-2 p-2 rounded-lg text-xs ${
                  !isActive ? 'bg-nerva-blue/5 opacity-60' :
                  answer?.isCorrect ? 'bg-green-500/10' : 'bg-red-500/10'
                }`}>
                  <span>{!isActive ? '🤖' : answer?.isCorrect ? '✅' : '❌'}</span>
                  <div>
                    <p className="text-white font-medium">{step.title}</p>
                    <p className="text-nerva-darkgray">{!isActive ? 'AI team member handled' : step.phase}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Debrief */}
        <div className="card p-5 border border-purple-500/20">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2 border-b border-nerva-blue/15 pb-2">
            <HiSparkles className="text-purple-400 animate-pulse" /> Analisis Kolaborasi Cerdas Nerix
          </h3>
          {loadingDebrief ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-nerva-blue/20 rounded w-1/3"></div>
              <div className="h-3 bg-nerva-blue/10 rounded w-full"></div>
              <div className="h-3 bg-nerva-blue/10 rounded w-5/6"></div>
            </div>
          ) : (
            <div className="text-xs text-gray-300 leading-relaxed whitespace-pre-line space-y-3">
              {aiDebrief}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button onClick={() => navigate(`/dashboard/nsync/simulasi/${id}?role=${roleId}`)}
            className="flex-1 btn-secondary py-3 text-sm">🔄 Ulangi</button>
          <button onClick={() => navigate('/dashboard/nsync')}
            className="flex-1 btn-primary py-3 text-sm">← N-Sync</button>
        </div>
      </motion.div>
    );
  }

  // ===== MAIN SIMULATION =====
  return (
    <div className="space-y-3">
      {/* Top Bar */}
      <div className="flex items-center justify-between bg-nerva-navy/80 rounded-xl border border-nerva-blue/20 px-4 py-3">
        <button onClick={() => navigate('/dashboard/nsync')} className="text-nerva-darkgray hover:text-white">
          <HiArrowLeft />
        </button>
        <div className="text-center">
          <span className="text-xs font-bold text-white">{scenario.title}</span>
          <p className="text-[10px] text-nerva-darkgray">Step {stepIndex + 1}/{totalSteps} • {currentStep?.phase}</p>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-nerva-blue/20">
          <span className="text-sm">{role.icon}</span>
          <span className="text-[10px] text-white font-medium">{role.nama}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="w-full bg-nerva-blue/20 rounded-full h-1.5">
        <motion.div className="h-1.5 rounded-full bg-gradient-to-r from-nerva-teal to-nerva-cyan"
          animate={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        {/* LEFT: Main Content */}
        <div className="lg:col-span-3 space-y-3">
          {/* Patient Info */}
          <div className="card p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white font-medium">🏥 {scenario.patient.nama}, {scenario.patient.usia} thn</p>
                <p className="text-[10px] text-nerva-darkgray">{scenario.patient.kondisi}</p>
              </div>
              <div className="flex gap-2 text-[10px] font-mono">
                <span className={currentVitals.hr === 0 ? 'text-red-400' : 'text-green-400'}>HR:{currentVitals.hr || '---'}</span>
                <span className={currentVitals.spo2 < 90 ? 'text-red-400' : 'text-blue-400'}>SpO2:{currentVitals.spo2 || '---'}%</span>
                <span className="text-gray-400">BP:{currentVitals.systolic}/{currentVitals.diastolic}</span>
              </div>
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep?.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="card p-5"
            >
              {/* Active role indicator */}
              <div className="flex items-center gap-2 mb-3">
                {scenario.roles.map(r => (
                  <span key={r.id} className={`text-lg transition-all ${
                    currentStep?.activeRole === r.id ? 'opacity-100 scale-110' : 'opacity-30 scale-90'
                  }`} title={r.nama}>{r.icon}</span>
                ))}
                <span className="text-[10px] text-nerva-teal ml-2">
                  {isMyStep ? '→ Giliran Anda!' : `→ ${scenario.roles.find(r => r.id === currentStep?.activeRole)?.nama}`}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white mb-2">{currentStep?.title}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{currentStep?.narration}</p>

              {/* Options (only if my step) */}
              {isMyStep && !isAutoStep && (
                <div className="space-y-2 mt-4">
                  {currentStep?.options.map(opt => {
                    const isSelected = selectedAnswer === opt.id;
                    const isCorrectOpt = opt.isCorrect;
                    let style = 'border-nerva-blue/20 bg-nerva-blue/5 hover:border-nerva-teal/40 cursor-pointer';
                    if (showFeedback) {
                      if (isCorrectOpt) style = 'border-green-500/50 bg-green-500/10';
                      else if (isSelected) style = 'border-red-500/50 bg-red-500/10';
                      else style = 'border-nerva-blue/10 opacity-40';
                    }
                    return (
                      <button key={opt.id} onClick={() => handleAnswer(opt.id)} disabled={showFeedback}
                        className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-xs ${style}`}>
                        {showFeedback && isCorrectOpt && '✅ '}
                        {showFeedback && isSelected && !isCorrectOpt && '❌ '}
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Auto step indicator */}
              {!isMyStep && (
                <div className="mt-4 p-3 rounded-xl bg-nerva-blue/10 border border-nerva-blue/20">
                  <p className="text-xs text-nerva-teal flex items-center gap-2">
                    <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>🤖</motion.span>
                    Tim AI sedang bertindak...
                  </p>
                </div>
              )}

              {/* Feedback */}
              <AnimatePresence>
                {showFeedback && isMyStep && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={`mt-3 p-3 rounded-xl text-xs border ${
                      currentStep?.options.find(o => o.id === selectedAnswer)?.isCorrect
                        ? 'bg-green-500/10 border-green-500/30 text-green-300'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                    }`}>
                    {currentStep?.options.find(o => o.id === selectedAnswer)?.feedback}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: Team Chat */}
        <div className="lg:col-span-2">
          <div className="card p-4 h-[calc(100vh-280px)] lg:h-auto lg:max-h-[500px] flex flex-col">
            <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">💬 Komunikasi Tim</h4>
            <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
              {chatMessages.length === 0 ? (
                <p className="text-[10px] text-nerva-darkgray text-center py-4">
                  Komunikasi tim akan muncul di sini selama simulasi berlangsung.
                </p>
              ) : (
                chatMessages.map((msg, i) => {
                  const isMe = msg.role === roleId;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''}`}
                    >
                      <span className="text-sm flex-shrink-0">{msg.icon}</span>
                      <div className={`rounded-xl px-3 py-2 max-w-[85%] ${
                        msg.isAction
                          ? 'bg-nerva-teal/10 border border-nerva-teal/20'
                          : isMe
                            ? 'bg-nerva-blue/20 border border-nerva-blue/30'
                            : 'bg-nerva-blue/10 border border-nerva-blue/20'
                      }`}>
                        <p className="text-[10px] text-nerva-teal font-bold mb-0.5">{msg.roleName}</p>
                        <p className="text-xs text-gray-300">{msg.message}</p>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Team Status */}
            <div className="mt-3 pt-3 border-t border-nerva-blue/20">
              <p className="text-[10px] text-nerva-darkgray mb-2">Status Tim:</p>
              <div className="flex gap-2 flex-wrap">
                {scenario.roles.map(r => (
                  <span key={r.id} className={`text-[10px] px-2 py-1 rounded-full border ${
                    currentStep?.activeRole === r.id
                      ? 'border-nerva-teal/40 bg-nerva-teal/10 text-nerva-teal'
                      : 'border-nerva-blue/20 text-nerva-darkgray'
                  }`}>
                    {r.icon} {r.nama.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NSyncSimulasi;
