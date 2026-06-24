import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiClock, HiArrowLeft } from 'react-icons/hi';
import { useGradeStore } from '../../../store/gradeStore';
import { questionBank } from '../../../data/mockAssessment';

const NGradeAssessment = () => {
  const navigate = useNavigate();
  const { currentAssessment, startAssessment, submitAnswer, completeAssessment } = useGradeStore();
  const [phase, setPhase] = useState('intro'); // intro | quiz | done
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timer, setTimer] = useState(30 * 60); // 30 minutes
  const questions = questionBank;
  const totalQuestions = questions.length;

  // Start timer during quiz
  useEffect(() => {
    if (phase !== 'quiz') return;
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const handleStart = () => {
    startAssessment();
    setPhase('quiz');
  };

  const currentIndex = currentAssessment?.currentIndex || 0;
  const currentQuestion = questions[currentIndex];

  const handleAnswer = (optionId) => {
    if (showFeedback || !currentQuestion) return;
    setSelectedAnswer(optionId);
    setShowFeedback(true);

    const isCorrect = optionId === currentQuestion.correctAnswer;
    submitAnswer(currentQuestion.id, optionId, isCorrect, currentQuestion.area, currentQuestion.points);

    // Auto-advance after 2.5s
    setTimeout(() => {
      if (currentIndex + 1 >= totalQuestions) {
        handleFinish();
      } else {
        setSelectedAnswer(null);
        setShowFeedback(false);
      }
    }, 2500);
  };

  const handleFinish = () => {
    completeAssessment();
    setPhase('done');
    setTimeout(() => navigate('/dashboard/ngrade/hasil'), 500);
  };

  const formatTimer = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  const timerWarning = timer < 60;
  const timerCaution = timer < 300 && !timerWarning;

  // ===== INTRO SCREEN =====
  if (phase === 'intro') {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto space-y-6">
        <button onClick={() => navigate('/dashboard/ngrade')} className="flex items-center gap-2 text-nerva-darkgray hover:text-white text-sm">
          <HiArrowLeft /> Kembali
        </button>

        <div className="card p-6 text-center">
          <div className="text-5xl mb-4">📝</div>
          <h2 className="text-xl font-bold text-white">Assessment Kompetensi</h2>
          <p className="text-sm text-nerva-darkgray mt-2">
            Uji kemampuan Anda di 7 area kompetensi keperawatan melalui {totalQuestions} pertanyaan klinis.
          </p>

          <div className="grid grid-cols-2 gap-3 mt-6">
            {[
              { icon: '❓', label: `${totalQuestions} Pertanyaan`, desc: 'MCQ & Case-based' },
              { icon: '⏱️', label: '30 Menit', desc: 'Waktu maksimal' },
              { icon: '🎯', label: '7 Area', desc: 'Kompetensi terintegrasi' },
              { icon: '📊', label: 'Skor Langsung', desc: 'Feedback per jawaban' },
            ].map((item, i) => (
              <div key={i} className="bg-nerva-blue/10 rounded-xl p-3 border border-nerva-blue/20">
                <span className="text-lg">{item.icon}</span>
                <p className="text-xs font-bold text-white mt-1">{item.label}</p>
                <p className="text-[10px] text-nerva-darkgray">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3 mt-4 text-left">
            <p className="text-xs text-yellow-300">
              ⚠️ Setelah dimulai, Anda tidak bisa kembali ke pertanyaan sebelumnya. Jawaban akan langsung direkam.
            </p>
          </div>

          <button onClick={handleStart}
            className="w-full btn-primary py-3 mt-6 text-sm font-semibold">
            🚀 Mulai Assessment
          </button>
        </div>
      </motion.div>
    );
  }

  // ===== QUIZ SCREEN =====
  if (!currentQuestion) return null;
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between bg-nerva-navy/80 rounded-xl border border-nerva-blue/20 px-4 py-3">
        <span className="text-xs text-nerva-darkgray">
          Soal <span className="text-white font-bold">{currentIndex + 1}</span>/{totalQuestions}
        </span>

        {/* Progress bar */}
        <div className="flex-1 mx-4">
          <div className="w-full bg-nerva-blue/20 rounded-full h-1.5">
            <motion.div
              className="h-1.5 rounded-full bg-gradient-to-r from-nerva-teal to-nerva-cyan"
              animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <div className={`flex items-center gap-1 px-3 py-1 rounded-full font-mono text-xs font-bold ${
          timerWarning ? 'bg-red-500/20 text-red-400 animate-pulse' : timerCaution ? 'bg-yellow-500/20 text-yellow-400' : 'bg-nerva-blue/20 text-white'
        }`}>
          <HiClock className="text-xs" />
          {formatTimer(timer)}
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="card p-5"
        >
          {/* Area badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              currentQuestion.difficulty === 'mudah' ? 'bg-green-500/20 text-green-400' :
              currentQuestion.difficulty === 'menengah' ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {currentQuestion.difficulty}
            </span>
            <span className="text-[10px] text-nerva-darkgray">
              {currentQuestion.points} poin
            </span>
          </div>

          {/* Question text */}
          <p className="text-sm text-white leading-relaxed whitespace-pre-line">{currentQuestion.question}</p>

          {/* Options */}
          <div className="space-y-2 mt-4">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedAnswer === opt.id;
              const isAnswer = opt.id === currentQuestion.correctAnswer;

              let optionStyle = 'border-nerva-blue/20 bg-nerva-blue/5 hover:border-nerva-teal/40 hover:bg-nerva-teal/5 cursor-pointer';
              if (showFeedback) {
                if (isAnswer) optionStyle = 'border-green-500/50 bg-green-500/10';
                else if (isSelected && !isAnswer) optionStyle = 'border-red-500/50 bg-red-500/10';
                else optionStyle = 'border-nerva-blue/10 bg-nerva-blue/5 opacity-50';
              }

              return (
                <motion.button
                  key={opt.id}
                  whileHover={!showFeedback ? { scale: 1.01 } : {}}
                  onClick={() => handleAnswer(opt.id)}
                  disabled={showFeedback}
                  className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm ${optionStyle}`}
                >
                  <span className={`${showFeedback && isAnswer ? 'text-green-300' : showFeedback && isSelected ? 'text-red-300' : 'text-white'}`}>
                    {showFeedback && isAnswer && '✅ '}
                    {showFeedback && isSelected && !isAnswer && '❌ '}
                    {opt.text}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 p-3 rounded-xl text-xs border ${
                  isCorrect ? 'bg-green-500/10 border-green-500/30 text-green-300' : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}
              >
                <p className="font-bold mb-1">{isCorrect ? '✅ Benar!' : '❌ Kurang Tepat'}</p>
                <p className="text-nerva-darkgray">{currentQuestion.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default NGradeAssessment;
