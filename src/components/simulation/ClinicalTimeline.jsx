import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const typeColors = {
  assessment: { bg: 'bg-cyan-500/20', border: 'border-cyan-500/40', dot: 'bg-cyan-400', text: 'text-cyan-300' },
  intervention: { bg: 'bg-green-500/20', border: 'border-green-500/40', dot: 'bg-green-400', text: 'text-green-300' },
  medication: { bg: 'bg-purple-500/20', border: 'border-purple-500/40', dot: 'bg-purple-400', text: 'text-purple-300' },
  communication: { bg: 'bg-amber-500/20', border: 'border-amber-500/40', dot: 'bg-amber-400', text: 'text-amber-300' },
  error: { bg: 'bg-red-500/20', border: 'border-red-500/40', dot: 'bg-red-400', text: 'text-red-300' },
};

const getActionCategory = (actionId, isCorrect) => {
  if (!isCorrect) return 'error';
  if (['monitor', 'sbar'].includes(actionId)) return 'assessment';
  if (['O2', 'posisi', 'IV', 'suction', 'cpr', 'defib'].includes(actionId)) return 'intervention';
  if (['obat'].includes(actionId)) return 'medication';
  if (['dokter'].includes(actionId)) return 'communication';
  return 'intervention';
};

const ClinicalTimeline = ({ events = [], maxVisible = 50 }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [events.length]);

  const displayEvents = events.slice(-maxVisible);

  if (displayEvents.length === 0) {
    return (
      <div className="bg-nerva-navy/50 rounded-xl border border-nerva-blue/20 p-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-white">📋 Timeline Klinis</span>
        </div>
        <p className="text-xs text-nerva-darkgray text-center py-2">
          Belum ada tindakan. Pilih pasien dan lakukan tindakan untuk memulai.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-nerva-navy/50 rounded-xl border border-nerva-blue/20 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-white">📋 Timeline Klinis</span>
        <span className="text-[10px] text-nerva-darkgray">{events.length} tindakan</span>
      </div>

      <div ref={scrollRef} className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        <AnimatePresence mode="popLayout">
          {displayEvents.map((event, idx) => {
            const category = getActionCategory(event.action, event.isCorrect);
            const colors = typeColors[category];

            return (
              <motion.div
                key={event.id || idx}
                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`flex-shrink-0 w-36 rounded-lg border ${colors.border} ${colors.bg} p-2 cursor-default`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
                  <span className={`text-[10px] font-mono ${colors.text}`}>
                    {event.timestamp || `#${idx + 1}`}
                  </span>
                </div>
                <p className="text-xs text-white font-medium truncate">
                  {event.isCorrect ? '✅' : '❌'} {event.action}
                </p>
                <p className="text-[10px] text-nerva-darkgray truncate mt-0.5">
                  → {event.patient}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex gap-3 mt-2 flex-wrap">
        {Object.entries({ assessment: 'Asesmen', intervention: 'Intervensi', medication: 'Obat', communication: 'Komunikasi' }).map(([key, label]) => (
          <div key={key} className="flex items-center gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${typeColors[key].dot}`} />
            <span className="text-[9px] text-nerva-darkgray">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClinicalTimeline;
