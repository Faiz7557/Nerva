import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { sopList } from '../../../data/mockSOP';
import { useGamificationStore } from '../../../store/gamificationStore';
import { useProgressStore } from '../../../store/progressStore';
import { HiArrowLeft, HiArrowRight, HiExclamation, HiCheck } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from '../../../components/shared/ProgressBar';
import toast from 'react-hot-toast';

const NLabsProcedureDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const sop = sopList.find(s => s.id === id);
  const { addXP, updateStat } = useGamificationStore();
  
  const { sopProgress, setSopProgress } = useProgressStore();
  const activeProgress = sopProgress[id] || { currentStep: 0, checkedItems: {} };
  const currentStep = activeProgress.currentStep;
  const checkedItems = activeProgress.checkedItems;

  const setCurrentStep = (step) => {
    setSopProgress(id, step, checkedItems);
  };

  const toggleCheck = (stepIdx, itemIdx) => {
    const key = `${stepIdx}-${itemIdx}`;
    const nextChecked = { ...checkedItems, [key]: !checkedItems[key] };
    setSopProgress(id, currentStep, nextChecked);
  };

  const isChecked = (stepIdx, itemIdx) => checkedItems[`${stepIdx}-${itemIdx}`] || false;

  if (!sop) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">📋</p>
        <p className="text-nerva-darkgray text-lg">SOP tidak ditemukan</p>
        <button onClick={() => navigate('/dashboard/nlabs?tab=procedure')} className="btn-primary mt-4">
          Kembali ke N-Labs
        </button>
      </div>
    );
  }

  const langkah = sop.langkah[currentStep] || sop.langkah[0];
  const progress = ((currentStep + 1) / sop.langkah.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button onClick={() => navigate('/dashboard/nlabs?tab=procedure')}
        className="flex items-center gap-2 text-nerva-darkgray hover:text-nerva-royal transition-colors font-medium">
        <HiArrowLeft /> Kembali ke N-Labs
      </button>

      {/* Header */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">{sop.icon}</span>
          <div>
            <h1 className="text-xl font-bold text-nerva-navy">{sop.judul}</h1>
            <p className="text-sm text-nerva-darkgray">Langkah {currentStep + 1} dari {sop.langkah.length}</p>
          </div>
        </div>
        <ProgressBar progress={progress} label="Progress Panduan" size="md" />
      </div>

      {/* Step Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {sop.langkah.map((l, i) => (
          <button key={i} onClick={() => setCurrentStep(i)}
            className={`flex-shrink-0 w-10 h-10 rounded-full font-bold text-sm transition-all
                       ${i === currentStep
                        ? 'bg-nerva-royal text-white shadow-nerva'
                        : i < currentStep
                          ? 'bg-nerva-green text-white'
                          : 'bg-nerva-light text-nerva-darkgray hover:bg-nerva-royal/10'}`}>
            {i < currentStep ? <HiCheck className="mx-auto" /> : l.nomor}
          </button>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div key={currentStep}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          className="card space-y-6">
          <div>
            <h2 className="text-lg font-bold text-nerva-navy flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-nerva-royal text-white flex items-center justify-center text-sm font-bold">
                {langkah.nomor}
              </span>
              {langkah.judul}
            </h2>
          </div>

          {/* Illustration Placeholder */}
          <div className="bg-nerva-gray rounded-nerva-sm p-8 text-center border-2 border-dashed border-nerva-light">
            <p className="text-4xl mb-2">🖼️</p>
            <p className="text-nerva-darkgray text-sm">Ilustrasi Langkah {langkah.nomor}: {langkah.judul}</p>
          </div>

          {/* Description */}
          <p className="text-nerva-navy leading-relaxed">{langkah.deskripsi}</p>

          {/* Warning */}
          {langkah.peringatan && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-nerva-sm p-4 flex items-start gap-3">
              <HiExclamation className="text-yellow-500 text-xl flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-yellow-800 text-sm">⚠️ Perhatian</p>
                <p className="text-yellow-700 text-sm">{langkah.peringatan}</p>
              </div>
            </div>
          )}

          {/* Checklist */}
          {langkah.checklist && (
            <div>
              <h3 className="font-semibold text-nerva-navy mb-3">📋 Checklist</h3>
              <div className="space-y-2">
                {langkah.checklist.map((item, j) => (
                  <label key={j}
                    className={`flex items-center gap-3 p-3 rounded-nerva-sm border cursor-pointer transition-all
                               ${isChecked(currentStep, j)
                                ? 'bg-green-50 border-nerva-green'
                                : 'bg-white border-nerva-light hover:border-nerva-royal'}`}>
                    <input type="checkbox" checked={isChecked(currentStep, j)}
                      onChange={() => toggleCheck(currentStep, j)}
                      className="w-5 h-5 rounded border-nerva-darkgray text-nerva-royal focus:ring-nerva-royal" />
                    <span className={`text-sm ${isChecked(currentStep, j) ? 'text-nerva-green line-through' : 'text-nerva-navy'}`}>
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className={`btn-secondary flex items-center gap-2 ${currentStep === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
          <HiArrowLeft /> Sebelumnya
        </button>
        
        {currentStep < sop.langkah.length - 1 ? (
          <button onClick={() => setCurrentStep(currentStep + 1)}
            className="btn-primary flex items-center gap-2">
            Selanjutnya <HiArrowRight />
          </button>
        ) : (
          <button onClick={() => {
            addXP(20, `N-Labs: ${sop.judul}`);
            updateStat('sopSelesai', (v) => v + 1);
            updateStat('totalSesi', (v) => v + 1);
            toast.success('✅ Prosedur selesai! +20 XP', { icon: '🗺️' });
            navigate('/dashboard/nlabs?tab=procedure');
          }}
            className="btn-teal flex items-center gap-2">
            ✅ Selesai
          </button>
        )}
      </div>
    </div>
  );
};

export default NLabsProcedureDetail;
