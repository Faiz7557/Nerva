import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiCheck, HiExclamation } from 'react-icons/hi';
import { medications } from '../../data/mockNRushLevels';

const MedicationPanel = ({ isOpen, onClose, patient, onAdminister }) => {
  const [selectedMed, setSelectedMed] = useState(null);
  const [selectedDose, setSelectedDose] = useState('');
  const [selectedRoute, setSelectedRoute] = useState('');
  const [checklist, setChecklist] = useState({
    benarPasien: false,
    benarObat: false,
    benarDosis: false,
    benarWaktu: false,
    benarRute: false,
  });
  const [result, setResult] = useState(null);

  const relevantMeds = medications.filter(m => {
    if (!patient) return true;
    const kondisi = patient.kondisi?.toLowerCase() || '';
    const indikasi = m.indikasi.toLowerCase();
    // Show all medications but highlight relevant ones
    return true;
  });

  const allChecked = Object.values(checklist).every(Boolean);

  const handleSelectMed = (med) => {
    setSelectedMed(med);
    setChecklist(prev => ({ ...prev, benarObat: true }));
    setSelectedRoute(med.rute);
  };

  const handleAdminister = () => {
    if (!allChecked) {
      setResult({ success: false, message: '⚠️ Verifikasi 5 Benar belum lengkap! Semua checklist harus dicentang sebelum pemberian obat.' });
      return;
    }
    setResult({ success: true, message: `✅ ${selectedMed.nama} berhasil diberikan kepada ${patient?.nama} via ${selectedRoute}` });
    onAdminister?.({
      medication: selectedMed,
      dose: selectedDose,
      route: selectedRoute,
      patient: patient?.id,
      verified: allChecked,
    });
  };

  const handleClose = () => {
    setSelectedMed(null);
    setSelectedDose('');
    setSelectedRoute('');
    setChecklist({ benarPasien: false, benarObat: false, benarDosis: false, benarWaktu: false, benarRute: false });
    setResult(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-nerva-navy border border-nerva-blue/30 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-nerva-blue/20">
            <div>
              <h3 className="text-white font-bold flex items-center gap-2">💊 Administrasi Obat</h3>
              <p className="text-[10px] text-nerva-darkgray mt-0.5">Prinsip 5 Benar Pemberian Obat</p>
            </div>
            <button onClick={handleClose} className="text-nerva-darkgray hover:text-white p-1">
              <HiX className="text-lg" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {!result ? (
              <>
                {/* 5 Benar Checklist */}
                <div className="bg-nerva-blue/10 rounded-xl p-4 border border-nerva-blue/20">
                  <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">
                    ✋ Verifikasi 5 Benar
                  </h4>
                  
                  {/* 1. Benar Pasien */}
                  <label className="flex items-center gap-3 py-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checklist.benarPasien}
                      onChange={(e) => setChecklist(prev => ({ ...prev, benarPasien: e.target.checked }))}
                      className="w-4 h-4 rounded accent-nerva-teal"
                    />
                    <div>
                      <span className="text-sm text-white group-hover:text-nerva-teal transition-colors">1. Benar Pasien</span>
                      {patient && <span className="text-[10px] text-nerva-darkgray ml-2">({patient.nama})</span>}
                    </div>
                  </label>

                  {/* 2. Benar Obat */}
                  <label className="flex items-center gap-3 py-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checklist.benarObat}
                      onChange={(e) => setChecklist(prev => ({ ...prev, benarObat: e.target.checked }))}
                      className="w-4 h-4 rounded accent-nerva-teal"
                    />
                    <div>
                      <span className="text-sm text-white group-hover:text-nerva-teal transition-colors">2. Benar Obat</span>
                      {selectedMed && <span className="text-[10px] text-nerva-teal ml-2">({selectedMed.nama})</span>}
                    </div>
                  </label>

                  {/* 3. Benar Dosis */}
                  <label className="flex items-center gap-3 py-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checklist.benarDosis}
                      onChange={(e) => setChecklist(prev => ({ ...prev, benarDosis: e.target.checked }))}
                      className="w-4 h-4 rounded accent-nerva-teal"
                    />
                    <span className="text-sm text-white group-hover:text-nerva-teal transition-colors">3. Benar Dosis</span>
                  </label>

                  {/* 4. Benar Waktu */}
                  <label className="flex items-center gap-3 py-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checklist.benarWaktu}
                      onChange={(e) => setChecklist(prev => ({ ...prev, benarWaktu: e.target.checked }))}
                      className="w-4 h-4 rounded accent-nerva-teal"
                    />
                    <span className="text-sm text-white group-hover:text-nerva-teal transition-colors">4. Benar Waktu</span>
                  </label>

                  {/* 5. Benar Rute */}
                  <label className="flex items-center gap-3 py-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checklist.benarRute}
                      onChange={(e) => setChecklist(prev => ({ ...prev, benarRute: e.target.checked }))}
                      className="w-4 h-4 rounded accent-nerva-teal"
                    />
                    <div>
                      <span className="text-sm text-white group-hover:text-nerva-teal transition-colors">5. Benar Rute</span>
                      {selectedRoute && <span className="text-[10px] text-nerva-teal ml-2">({selectedRoute})</span>}
                    </div>
                  </label>
                </div>

                {/* Medication Selection */}
                <div>
                  <h4 className="text-xs font-bold text-white mb-2">Pilih Obat:</h4>
                  <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto">
                    {relevantMeds.map((med) => (
                      <button
                        key={med.id}
                        onClick={() => handleSelectMed(med)}
                        className={`text-left px-3 py-2 rounded-lg border transition-all text-xs ${
                          selectedMed?.id === med.id
                            ? 'border-nerva-teal/50 bg-nerva-teal/10 text-white'
                            : 'border-nerva-blue/20 bg-nerva-blue/5 text-gray-300 hover:bg-nerva-blue/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{med.nama}</span>
                          <span className="text-[9px] text-nerva-darkgray">{med.rute}</span>
                        </div>
                        <p className="text-[9px] text-nerva-darkgray mt-0.5">{med.indikasi}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Administer Button */}
                <button
                  onClick={handleAdminister}
                  disabled={!selectedMed}
                  className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                    allChecked && selectedMed
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-green-500/20'
                      : 'bg-nerva-blue/20 text-nerva-darkgray'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  {allChecked ? <HiCheck /> : <HiExclamation />}
                  {allChecked ? 'Berikan Obat' : 'Lengkapi 5 Benar'}
                </button>
              </>
            ) : (
              /* Result */
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-4">
                <div className={`text-4xl mb-3 ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                  {result.success ? '✅' : '⚠️'}
                </div>
                <p className="text-sm text-white mb-4">{result.message}</p>
                <button onClick={handleClose}
                  className="px-6 py-2 rounded-lg bg-nerva-blue/30 text-white text-sm hover:bg-nerva-blue/50 transition-all">
                  Tutup
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MedicationPanel;
