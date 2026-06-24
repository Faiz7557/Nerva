import { motion } from 'framer-motion';

const prioritasConfig = {
  merah: { bg: 'bg-red-500', text: 'text-red-400', border: 'border-red-500/40', label: 'MERAH', bandBg: 'bg-red-500/20' },
  kuning: { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-500/40', label: 'KUNING', bandBg: 'bg-yellow-500/20' },
  hijau: { bg: 'bg-green-500', text: 'text-green-400', border: 'border-green-500/40', label: 'HIJAU', bandBg: 'bg-green-500/20' },
  hitam: { bg: 'bg-gray-700', text: 'text-gray-400', border: 'border-gray-500/40', label: 'HITAM', bandBg: 'bg-gray-700/20' },
};

const PatientCard = ({ patient, isSelected = false, onSelect, compact = false }) => {
  if (!patient) return null;

  const isPending = patient.triageStatus === 'pending';
  const config = isPending
    ? { bg: 'bg-gray-600', text: 'text-gray-400', border: 'border-gray-500/40', label: '❔ BELUM DITRIASE', bandBg: 'bg-gray-600/20' }
    : (prioritasConfig[patient.prioritas] || prioritasConfig.hijau);
  const healthPercent = patient.maxTimer > 0 ? Math.round((patient.healthTimer / patient.maxTimer) * 100) : 0;
  const isCritical = healthPercent < 30;
  const isDone = patient.tertangani;
  const vs = patient.vitalSigns || {};

  const statusLabel = isDone ? 'Selesai' : patient.memburuk ? 'Memburuk!' : isCritical ? 'Kritis!' : 'Menunggu';
  const statusColor = isDone ? 'text-green-400' : isCritical || patient.memburuk ? 'text-red-400' : 'text-nerva-darkgray';

  if (compact) {
    return (
      <button
        onClick={() => onSelect?.(patient.id)}
        className={`w-full text-left px-3 py-2 rounded-lg border transition-all ${
          isSelected ? `${config.border} ${config.bandBg}` : 'border-nerva-blue/20 bg-nerva-navy/50 hover:bg-nerva-blue/10'
        } ${isDone ? 'opacity-50' : ''}`}
      >
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${config.bg} ${isCritical && !isDone ? 'animate-pulse' : ''}`} />
          <span className="text-xs text-white font-medium truncate">{patient.nama}</span>
          <span className={`text-[9px] ml-auto ${statusColor}`}>{statusLabel}</span>
        </div>
      </button>
    );
  }

  return (
    <motion.button
      onClick={() => !isDone && onSelect?.(patient.id)}
      whileHover={!isDone ? { scale: 1.01 } : {}}
      whileTap={!isDone ? { scale: 0.99 } : {}}
      className={`w-full text-left rounded-xl border-2 overflow-hidden transition-all ${
        isSelected
          ? `${config.border} shadow-lg ring-1 ring-offset-0 ring-${config.bg.replace('bg-', '')}/20`
          : isDone
            ? 'border-green-500/20 opacity-60'
            : `border-nerva-blue/20 hover:${config.border}`
      }`}
    >
      {/* Triage Color Band */}
      <div className={`h-1.5 ${config.bg}`} />

      <div className="p-3 bg-nerva-navy/80">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${config.bg} text-white`}>
                {config.label}
              </span>
              <span className="text-sm font-semibold text-white">{patient.nama}</span>
            </div>
            <p className="text-[10px] text-nerva-darkgray mt-0.5">
              {patient.gender === 'L' ? '♂' : '♀'} {patient.usia} tahun
            </p>
          </div>
          <span className={`text-[10px] font-semibold ${statusColor} ${isCritical && !isDone ? 'animate-pulse' : ''}`}>
            {isDone ? '✅' : ''} {statusLabel}
          </span>
        </div>

        {/* Condition */}
        <p className="text-xs text-gray-300 mb-2 line-clamp-2">{patient.kondisi}</p>

        {/* Mini Vitals */}
        <div className="flex gap-3 text-[10px] font-mono mb-2">
          <span className={vs.hr === 0 ? 'text-red-400' : 'text-green-400'}>
            ❤️ {vs.hr || '---'}
          </span>
          <span className={vs.spo2 < 90 ? 'text-red-400' : 'text-blue-400'}>
            O₂ {vs.spo2 || '---'}%
          </span>
          <span className="text-gray-400">
            BP {vs.systolic}/{vs.diastolic}
          </span>
        </div>

        {/* Health Timer Bar */}
        {!isDone && (
          <div className="w-full bg-gray-800 rounded-full h-1.5">
            <motion.div
              className={`h-1.5 rounded-full ${healthPercent > 50 ? 'bg-green-500' : healthPercent > 25 ? 'bg-yellow-500' : 'bg-red-500'}`}
              initial={false}
              animate={{ width: `${healthPercent}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        )}

        {/* Actions done */}
        {patient.tindakanDilakukan?.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {patient.tindakanDilakukan.map((t, i) => (
              <span key={i} className={`text-[9px] px-1.5 py-0.5 rounded ${
                patient.tindakanBenar?.includes(t) ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.button>
  );
};

export default PatientCard;
