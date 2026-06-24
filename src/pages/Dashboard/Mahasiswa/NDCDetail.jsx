import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowLeft, HiArrowRight, HiCheck, HiLightBulb } from 'react-icons/hi';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useNdcStore } from '../../../store/ndcStore';

const NDCDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addXP, checkBadges } = useGamificationStore();
  const { modules } = useNdcStore();
  const mod = modules.find(m => m.id === id);

  const [phase, setPhase] = useState('content'); // content | quiz | result
  const [sectionIndex, setSectionIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  if (!mod) {
    return (
      <div className="text-center py-8">
        <p className="text-nerva-darkgray">Modul tidak ditemukan.</p>
        <button onClick={() => navigate('/dashboard/ndc')} className="btn-primary mt-3 text-sm">Kembali</button>
      </div>
    );
  }

  const currentSection = mod.sections[sectionIndex];
  const currentQuiz = mod.quiz[quizIndex];
  const totalSections = mod.sections.length;

  const handleNextSection = () => {
    if (sectionIndex < totalSections - 1) {
      setSectionIndex(sectionIndex + 1);
    } else {
      setPhase('quiz');
    }
  };

  const handleQuizAnswer = (optId) => {
    if (showFeedback) return;
    setSelectedAnswer(optId);
    setShowFeedback(true);
    const isCorrect = optId === currentQuiz.correctAnswer;
    setAnswers([...answers, { questionId: currentQuiz.id, answerId: optId, isCorrect }]);

    setTimeout(() => {
      if (quizIndex + 1 >= mod.quiz.length) {
        // Done — calculate score & save
        const correctCount = [...answers, { isCorrect }].filter(a => a.isCorrect).length;
        const score = Math.round((correctCount / mod.quiz.length) * 100);
        
        // Save completion
        try {
          const completed = JSON.parse(localStorage.getItem('nerva-dc-completed') || '[]');
          if (!completed.includes(mod.id)) {
            completed.push(mod.id);
            localStorage.setItem('nerva-dc-completed', JSON.stringify(completed));
          }
        } catch {}

        const xp = Math.round(20 * (score / 100));
        if (xp > 0) {
          addXP(xp, 'N-DC');
          toast.success(`+${xp} XP dari N-DC!`);
        }
        checkBadges();
        if (score >= 80) confetti({ particleCount: 100, spread: 60, origin: { y: 0.6 } });
        
        setPhase('result');
      } else {
        setQuizIndex(quizIndex + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      }
    }, 2200);
  };

  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalQuiz = mod.quiz.length;
  const score = totalQuiz > 0 ? Math.round((correctCount / totalQuiz) * 100) : 0;

  // ===== CONTENT PHASE =====
  if (phase === 'content') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-4">
        <button onClick={() => navigate('/dashboard/ndc')} className="flex items-center gap-2 text-nerva-darkgray hover:text-white text-sm">
          <HiArrowLeft /> Kembali ke N-DC
        </button>

        {/* Module Header */}
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{mod.icon}</span>
            <div>
              <h1 className="text-lg font-bold text-white">{mod.title}</h1>
              <p className="text-xs text-nerva-darkgray">Materi {sectionIndex + 1}/{totalSections}</p>
            </div>
          </div>
          <div className="w-full bg-nerva-blue/20 rounded-full h-1.5 mt-3">
            <motion.div
              className={`h-1.5 rounded-full bg-gradient-to-r ${mod.color}`}
              animate={{ width: `${((sectionIndex + 1) / totalSections) * 100}%` }}
            />
          </div>
        </div>

        {/* Section Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="card p-5"
          >
            <h2 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <HiLightBulb className="text-yellow-400" />
              {currentSection.title}
            </h2>

            {/* Content with markdown-like rendering */}
            <div className="text-xs text-gray-300 leading-relaxed space-y-3">
              {currentSection.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="whitespace-pre-line">{paragraph}</p>
              ))}
            </div>

            {/* Key Points */}
            {currentSection.keyPoints && (
              <div className="mt-4 bg-nerva-blue/10 rounded-xl p-4 border border-nerva-blue/20">
                <h4 className="text-xs font-bold text-nerva-teal mb-2">📌 Key Points</h4>
                <ul className="space-y-1.5">
                  {currentSection.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                      <span className="text-nerva-teal flex-shrink-0">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tips */}
            {currentSection.tips && (
              <div className="mt-3 bg-yellow-500/5 rounded-xl p-3 border border-yellow-500/20">
                <p className="text-xs text-yellow-300 flex items-start gap-2">
                  <span className="flex-shrink-0">💡</span>
                  {currentSection.tips[0]}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3">
          <button
            onClick={() => sectionIndex > 0 && setSectionIndex(sectionIndex - 1)}
            disabled={sectionIndex === 0}
            className="btn-secondary py-2.5 px-4 text-sm disabled:opacity-30"
          >
            ← Sebelumnya
          </button>
          <button onClick={handleNextSection} className="flex-1 btn-primary py-2.5 text-sm flex items-center justify-center gap-2">
            {sectionIndex < totalSections - 1 ? (
              <>Selanjutnya <HiArrowRight /></>
            ) : (
              <>Mulai Quiz <HiArrowRight /></>
            )}
          </button>
        </div>
      </motion.div>
    );
  }

  // ===== QUIZ PHASE =====
  if (phase === 'quiz' && currentQuiz) {
    const isCorrect = selectedAnswer === currentQuiz.correctAnswer;
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-4">
        {/* Quiz header */}
        <div className="flex items-center justify-between bg-nerva-navy/80 rounded-xl border border-nerva-blue/20 px-4 py-3">
          <span className="text-xs text-nerva-darkgray">Quiz {quizIndex + 1}/{totalQuiz}</span>
          <div className="flex-1 mx-4">
            <div className="w-full bg-nerva-blue/20 rounded-full h-1.5">
              <motion.div className={`h-1.5 rounded-full bg-gradient-to-r ${mod.color}`}
                animate={{ width: `${((quizIndex + 1) / totalQuiz) * 100}%` }} />
            </div>
          </div>
          <span className="text-xs text-nerva-teal font-bold">{mod.icon} {mod.title}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuiz.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="card p-5"
          >
            {/* Scenario */}
            {currentQuiz.scenario && (
              <div className="bg-nerva-blue/10 rounded-xl p-3 mb-3 border border-nerva-blue/20">
                <p className="text-xs text-gray-300 italic">{currentQuiz.scenario}</p>
              </div>
            )}

            {/* Question */}
            <p className="text-sm text-white font-medium mb-4">{currentQuiz.question}</p>

            {/* Options */}
            <div className="space-y-2">
              {currentQuiz.options.map(opt => {
                const isSelected = selectedAnswer === opt.id;
                const isAnswer = opt.id === currentQuiz.correctAnswer;
                let style = 'border-nerva-blue/20 bg-nerva-blue/5 hover:border-nerva-teal/40 cursor-pointer';
                if (showFeedback) {
                  if (isAnswer) style = 'border-green-500/50 bg-green-500/10';
                  else if (isSelected) style = 'border-red-500/50 bg-red-500/10';
                  else style = 'border-nerva-blue/10 opacity-40';
                }
                return (
                  <button key={opt.id} onClick={() => handleQuizAnswer(opt.id)} disabled={showFeedback}
                    className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-xs ${style}`}>
                    {showFeedback && isAnswer && '✅ '}
                    {showFeedback && isSelected && !isAnswer && '❌ '}
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {showFeedback && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`mt-3 p-3 rounded-xl text-xs border ${
                    isCorrect ? 'bg-green-500/10 border-green-500/30 text-green-300' : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}>
                  <p className="font-bold mb-1">{isCorrect ? '✅ Benar!' : '❌ Kurang Tepat'}</p>
                  <p className="text-nerva-darkgray">{currentQuiz.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    );
  }

  // ===== RESULT PHASE =====
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto space-y-6 text-center">
      <div className="card p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl font-bold border-4 ${
            score >= 80 ? 'border-green-500/50 text-green-400 bg-green-500/10' :
            score >= 60 ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
            'border-red-500/50 text-red-400 bg-red-500/10'
          }`}>
          {score}
        </motion.div>
        <h2 className="text-xl font-bold text-white mt-3">
          {score >= 80 ? '🎉 Excellent!' : score >= 60 ? '👍 Bagus!' : '📖 Pelajari Lagi'}
        </h2>
        <p className="text-xs text-nerva-darkgray mt-1">{mod.title} — {correctCount}/{totalQuiz} benar</p>
        <p className="text-xs text-nerva-teal mt-2 font-medium">
          +{Math.round(20 * (score / 100))} XP diperoleh
        </p>
      </div>

      <div className="flex gap-3">
        <button onClick={() => { setPhase('content'); setSectionIndex(0); setQuizIndex(0); setAnswers([]); setSelectedAnswer(null); setShowFeedback(false); }}
          className="flex-1 btn-secondary py-3 text-sm">🔄 Ulangi Modul</button>
        <button onClick={() => navigate('/dashboard/ndc')}
          className="flex-1 btn-primary py-3 text-sm">📚 Kembali ke N-DC</button>
      </div>
    </motion.div>
  );
};

export default NDCDetail;
