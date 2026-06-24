import { motion } from 'framer-motion';

const getVitalStatus = (label, value, thresholds) => {
  if (!thresholds) return 'normal';
  if (label === 'HR') {
    if (value === 0) return 'critical';
    if (value > (thresholds.hr || 130) || value < 50) return 'critical';
    if (value > 110 || value < 55) return 'warning';
    return 'normal';
  }
  if (label === 'SpO2') {
    if (value <= 0) return 'critical';
    if (value < (thresholds.spo2 || 90)) return 'critical';
    if (value < 94) return 'warning';
    return 'normal';
  }
  if (label === 'SBP') {
    if (value <= 0) return 'critical';
    if (value < (thresholds.systolic || 80) || value > 180) return 'critical';
    if (value < 90 || value > 150) return 'warning';
    return 'normal';
  }
  if (label === 'RR') {
    if (value <= 0) return 'critical';
    if (value > (thresholds.rr || 35) || value < 8) return 'critical';
    if (value > 25 || value < 10) return 'warning';
    return 'normal';
  }
  if (label === 'Temp') {
    if (value > (thresholds.temp || 39.5) || value < 35) return 'critical';
    if (value > 38.5 || value < 36) return 'warning';
    return 'normal';
  }
  if (label === 'GCS') {
    if (value <= (thresholds.gcs || 8)) return 'critical';
    if (value <= 12) return 'warning';
    return 'normal';
  }
  return 'normal';
};

const statusColors = {
  normal: { text: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30', glow: '' },
  warning: { text: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', glow: '' },
  critical: { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', glow: 'animate-pulse' },
};

// Simple ECG-like SVG waveform
const ECGWave = ({ color, animated }) => (
  <svg viewBox="0 0 120 30" className={`w-full h-6 ${animated ? 'opacity-100' : 'opacity-30'}`}>
    <motion.path
      d="M0,15 L15,15 L20,15 L25,5 L30,25 L35,15 L45,15 L50,15 L55,12 L60,18 L65,15 L120,15"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />
  </svg>
);

// SpO2 pleth waveform
const PlethWave = ({ color, animated }) => (
  <svg viewBox="0 0 120 30" className={`w-full h-6 ${animated ? 'opacity-100' : 'opacity-30'}`}>
    <motion.path
      d="M0,25 Q10,25 15,20 Q20,5 25,5 Q30,5 35,20 Q40,25 50,25 Q60,25 65,20 Q70,5 75,5 Q80,5 85,20 Q90,25 100,25 L120,25"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
    />
  </svg>
);

const VitalRow = ({ label, value, unit, thresholds, waveform }) => {
  const status = getVitalStatus(label, value, thresholds);
  const colors = statusColors[status];
  
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${colors.bg} border ${colors.border} ${colors.glow}`}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-nerva-darkgray uppercase tracking-wider">{label}</span>
          <span className={`text-sm font-mono font-bold ${colors.text}`}>
            {value === 0 && (label === 'HR' || label === 'SpO2') ? '---' : value}
            <span className="text-[9px] ml-0.5 font-normal opacity-60">{unit}</span>
          </span>
        </div>
        {waveform && (
          <div className="mt-0.5">
            {waveform === 'ecg' && <ECGWave color={status === 'critical' ? '#f87171' : status === 'warning' ? '#fbbf24' : '#4ade80'} animated={value > 0} />}
            {waveform === 'pleth' && <PlethWave color={status === 'critical' ? '#f87171' : '#60a5fa'} animated={value > 0} />}
          </div>
        )}
      </div>
    </div>
  );
};

const VitalSignsMonitor = ({ patient, compact = false }) => {
  if (!patient) return null;

  const vs = patient.vitalSigns || {};
  const th = patient.criticalThresholds || {};
  const hasAlarm = Object.keys(vs).some(key => {
    const labelMap = { hr: 'HR', spo2: 'SpO2', systolic: 'SBP', rr: 'RR', temp: 'Temp', gcs: 'GCS' };
    return getVitalStatus(labelMap[key] || key, vs[key], th) === 'critical';
  });

  if (compact) {
    return (
      <div className={`flex gap-2 text-xs font-mono ${hasAlarm ? 'animate-pulse' : ''}`}>
        <span className={`${getVitalStatus('HR', vs.hr, th) === 'critical' ? 'text-red-400' : 'text-green-400'}`}>
          ❤️{vs.hr || '---'}
        </span>
        <span className={`${getVitalStatus('SpO2', vs.spo2, th) === 'critical' ? 'text-red-400' : 'text-blue-400'}`}>
          O₂{vs.spo2 || '---'}%
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-gray-950 rounded-xl border ${hasAlarm ? 'border-red-500/50 shadow-lg shadow-red-500/20' : 'border-nerva-blue/30'} overflow-hidden`}
    >
      {/* Header */}
      <div className={`px-3 py-2 flex items-center justify-between ${hasAlarm ? 'bg-red-500/10' : 'bg-nerva-blue/10'}`}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-white">📊 Monitor</span>
          <span className="text-[10px] text-nerva-darkgray">{patient.nama}</span>
        </div>
        {hasAlarm && (
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-[10px] font-bold text-red-400 flex items-center gap-1"
          >
            🔔 ALARM
          </motion.span>
        )}
      </div>

      {/* Vitals Grid */}
      <div className="p-2 grid grid-cols-2 gap-1.5">
        <VitalRow label="HR" value={vs.hr} unit="bpm" thresholds={th} waveform="ecg" />
        <VitalRow label="SpO2" value={vs.spo2} unit="%" thresholds={th} waveform="pleth" />
        <VitalRow label="SBP" value={`${vs.systolic}/${vs.diastolic}`} unit="mmHg" thresholds={th} />
        <VitalRow label="RR" value={vs.rr} unit="/min" thresholds={th} />
        <VitalRow label="Temp" value={vs.temp} unit="°C" thresholds={th} />
        <VitalRow label="GCS" value={vs.gcs} unit="/15" thresholds={th} />
      </div>
    </motion.div>
  );
};

export default VitalSignsMonitor;
