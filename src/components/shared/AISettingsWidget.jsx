import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineAdjustments, HiEye, HiEyeOff, HiSparkles, HiQuestionMarkCircle, HiX } from 'react-icons/hi';
import { saveAIConfig, getAIConfig } from '../../services/aiService';
import toast from 'react-hot-toast';

const AISettingsWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState({ apiKey: '', modelName: 'gemini-2.0-flash', isOnline: false });
  const [showKey, setShowKey] = useState(false);

  // Sync state with current config
  const refreshConfig = () => {
    const current = getAIConfig();
    setConfig(current);
  };

  useEffect(() => {
    refreshConfig();

    // Listen to open request event
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('nerva_open_ai_settings', handleOpen);
    
    // Listen to update event
    window.addEventListener('nerva_ai_config_updated', refreshConfig);

    return () => {
      window.removeEventListener('nerva_open_ai_settings', handleOpen);
      window.removeEventListener('nerva_ai_config_updated', refreshConfig);
    };
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    saveAIConfig(config.apiKey, config.modelName);
    toast.success('Konfigurasi AI berhasil disimpan!');
    setIsOpen(false);
  };

  const handleReset = () => {
    saveAIConfig('', 'gemini-2.0-flash');
    setConfig({ apiKey: '', modelName: 'gemini-2.0-flash', isOnline: false });
    toast.success('Konfigurasi AI di-reset ke Model Lokal!');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Status Indicator (Bottom-Left to avoid overlap with tutor chat on bottom-right) */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-4 left-4 z-40 p-2.5 rounded-full bg-slate-900 border border-slate-800 flex items-center gap-2 shadow-lg hover:border-cyan-500/50 transition-all group"
      >
        <div className="relative flex">
          <HiOutlineAdjustments className="text-xl text-slate-400 group-hover:text-cyan-400 transition-colors" />
          <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-slate-900
            ${config.isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} 
          />
        </div>
        <span className="text-[10px] font-semibold text-slate-400 max-w-0 overflow-hidden group-hover:max-w-[100px] whitespace-nowrap transition-all duration-300">
          {config.isOnline ? 'AI Online' : 'AI Local Mode'}
        </span>
      </motion.button>

      {/* Configuration Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/20">
                <div className="flex items-center gap-2">
                  <HiSparkles className="text-cyan-400 text-lg" />
                  <div className="text-left">
                    <h3 className="text-white font-bold text-sm">NERVA AI — Hybrid Manager</h3>
                    <p className="text-[10px] text-slate-400">Atur kunci API Google Gemini Anda</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-1 rounded-lg hover:bg-slate-850 text-slate-400 hover:text-white transition-colors"
                >
                  <HiX className="text-lg" />
                </button>
              </div>

              {/* Body */}
              <form onSubmit={handleSave} className="p-6 space-y-4 text-left">
                {/* Active Status Banner */}
                <div className={`p-3.5 rounded-xl border flex items-center gap-3
                  ${config.isOnline 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                    : 'bg-amber-500/10 border-amber-500/20 text-amber-400'}`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${config.isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                  <div className="flex-1">
                    <p className="text-xs font-bold">{config.isOnline ? 'Status: ONLINE (Gemini Active)' : 'Status: LOCAL MODE (Fallback Active)'}</p>
                    <p className="text-[9px] text-slate-400 leading-normal mt-0.5">
                      {config.isOnline 
                        ? `Sistem mendeteksi API Key valid. Kueri AI Ask Nerix & generator kasus berjalan secara live.`
                        : 'Sistem menggunakan database fallback lokal. Masukkan API Key untuk mengaktifkan AI dinamis.'}
                    </p>
                  </div>
                </div>

                {/* API Key Input */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Google Gemini API Key
                  </label>
                  <div className="relative">
                    <input
                      type={showKey ? 'text' : 'password'}
                      placeholder="Masukkan VITE_GEMINI_API_KEY..."
                      value={config.apiKey}
                      onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 pr-10 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey(!showKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-350 transition-colors"
                    >
                      {showKey ? <HiEyeOff className="text-base" /> : <HiEye className="text-base" />}
                    </button>
                  </div>
                  <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] text-cyan-400 hover:underline mt-1.5 font-medium"
                  >
                    <HiQuestionMarkCircle className="text-sm" /> Dapatkan API Key gratis di Google AI Studio &rarr;
                  </a>
                </div>

                {/* Model Selector */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Model Generatif
                  </label>
                  <select
                    value={config.modelName}
                    onChange={(e) => setConfig({ ...config, modelName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50"
                  >
                    <option value="gemini-2.0-flash">gemini-2.0-flash (Sangat Cepat & Direkomendasikan)</option>
                    <option value="gemini-1.5-flash">gemini-1.5-flash (Ringan)</option>
                    <option value="gemini-1.5-pro">gemini-1.5-pro (Penalaran Kompleks)</option>
                  </select>
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-2 pt-2 border-t border-slate-800 mt-6">
                  <button 
                    type="button" 
                    onClick={handleReset}
                    className="flex-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white py-2.5 rounded-xl text-xs font-semibold transition-all"
                  >
                    Reset Lokal
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2.5 rounded-xl text-xs shadow-lg shadow-cyan-500/20 hover:shadow-cyan-600/30 transition-all"
                  >
                    Simpan Konfigurasi
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AISettingsWidget;
