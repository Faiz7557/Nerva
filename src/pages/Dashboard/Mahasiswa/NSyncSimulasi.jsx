import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowLeft } from 'react-icons/hi';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { useGamificationStore } from '../../../store/gamificationStore';
import scenarios from '../../../data/mockSyncScenarios';

const NSyncSimulasi = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roleId = searchParams.get('role') || 'leader';
  const { addXP, checkBadges } = useGamificationStore();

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
    const correctCount = answers.filter(a => a.isCorrect).length;
    const totalAnswered = answers.length;
    const score = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

    // Save completion
    try {
      const completed = JSON.parse(localStorage.getItem('nerva-sync-completed') || '{}');
      completed[scenario.id] = score;
      localStorage.setItem('nerva-sync-completed', JSON.stringify(completed));
    } catch {}

    const xp = Math.round(30 * (score / 100));
    if (xp > 0) {
      addXP(xp, 'N-Sync');
      toast.success(`+${xp} XP dari N-Sync!`);
    }
    checkBadges();
    if (score >= 80) confetti({ particleCount: 120, spread: 60, origin: { y: 0.6 } });

    setPhase('result');
  };

  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalAnswered = answers.length;
  const score = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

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
          <h3 className="text-sm font-bold text-white mb-3">🤖 AI Debrief</h3>
          <div className="space-y-2 text-xs text-gray-300">
            <div className="bg-green-500/5 rounded-lg p-3 border border-green-500/20">
              <p className="text-green-400 font-medium mb-1">✅ Kekuatan Tim:</p>
              <p>Koordinasi dalam skenario {scenario.title} menunjukkan pemahaman yang baik tentang peran masing-masing anggota tim.</p>
            </div>
            <div className="bg-yellow-500/5 rounded-lg p-3 border border-yellow-500/20">
              <p className="text-yellow-400 font-medium mb-1">⚠️ Area Peningkatan:</p>
              <p>{score < 80 ? 'Perlu meningkatkan kecepatan dan ketepatan pengambilan keputusan dalam peran ' + role.nama + '.' : 'Pertahankan performa ini! Coba peran lain untuk perspektif yang lebih luas.'}</p>
            </div>
          </div>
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
