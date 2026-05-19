import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiLockClosed } from 'react-icons/hi';

const NSync = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">🔗 N-Sync — Hybrid Simulation System</h1>
        <p className="section-subtitle">Integrasikan manekin fisik dengan aplikasi digital untuk pengalaman simulasi realistis</p>
      </div>

      {/* Banner */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-nerva-royal to-nerva-teal rounded-nerva p-8 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5" />
        <div className="relative z-10">
          <span className="text-5xl mb-4 block">🚧</span>
          <h2 className="text-2xl font-bold mb-2">Dalam Pengembangan</h2>
          <p className="text-white/80 max-w-lg mx-auto">
            N-Sync adalah fitur hybrid simulation yang menghubungkan sensor IoT pada manekin fisik 
            dengan aplikasi NERVA untuk pengalaman belajar yang paling realistis
          </p>
        </div>
      </motion.div>

      {/* Concept Explanation */}
      <div className="card">
        <h2 className="text-xl font-bold text-nerva-navy mb-4">Konsep N-Sync</h2>
        <p className="text-nerva-darkgray mb-6">
          N-Sync menghubungkan dunia fisik dan digital dalam pembelajaran keperawatan. 
          Dengan sensor IoT yang dipasang pada manekin simulasi, setiap tindakan yang dilakukan 
          mahasiswa akan terdeteksi dan dianalisis secara real-time oleh sistem NERVA.
        </p>

        {/* Architecture Diagram */}
        <div className="bg-nerva-gray rounded-nerva p-8">
          <h3 className="text-center font-semibold text-nerva-navy mb-6">Arsitektur Sistem</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {/* Manekin */}
            <div className="bg-white rounded-nerva p-6 border-2 border-nerva-royal text-center shadow-nerva min-w-[160px]">
              <span className="text-4xl block mb-2">🧍</span>
              <p className="font-bold text-nerva-navy">Manekin</p>
              <p className="text-xs text-nerva-darkgray">Simulator Fisik</p>
            </div>

            <div className="text-2xl text-nerva-royal font-bold md:rotate-0 rotate-90">←→</div>

            {/* Sensor */}
            <div className="bg-white rounded-nerva p-6 border-2 border-nerva-teal text-center shadow-nerva min-w-[160px]">
              <span className="text-4xl block mb-2">📡</span>
              <p className="font-bold text-nerva-navy">Sensor IoT</p>
              <p className="text-xs text-nerva-darkgray">ESP32 + Sensors</p>
            </div>

            <div className="text-2xl text-nerva-teal font-bold md:rotate-0 rotate-90">←→</div>

            {/* Aplikasi */}
            <div className="bg-white rounded-nerva p-6 border-2 border-nerva-royal text-center shadow-nerva min-w-[160px]">
              <span className="text-4xl block mb-2">📱</span>
              <p className="font-bold text-nerva-navy">Aplikasi NERVA</p>
              <p className="text-xs text-nerva-darkgray">Real-time Analysis</p>
            </div>
          </div>

          <div className="flex justify-center mt-4">
            <div className="text-2xl text-nerva-royal font-bold rotate-90 md:rotate-0">↕</div>
          </div>

          <div className="flex justify-center mt-2">
            <div className="bg-white rounded-nerva p-6 border-2 border-nerva-green text-center shadow-nerva min-w-[160px]">
              <span className="text-4xl block mb-2">📊</span>
              <p className="font-bold text-nerva-navy">N-Track Dashboard</p>
              <p className="text-xs text-nerva-darkgray">Performance Analytics</p>
            </div>
          </div>
        </div>
      </div>

      {/* Planned Components */}
      <div className="card">
        <h2 className="text-xl font-bold text-nerva-navy mb-4">Komponen yang Direncanakan</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: '🔌', title: 'Sensor Tekanan', desc: 'Mendeteksi kedalaman dan kecepatan kompresi CPR' },
            { icon: '📐', title: 'Sensor Sudut', desc: 'Mengukur sudut tusukan jarum saat injeksi' },
            { icon: '🌡️', title: 'Sensor Suhu', desc: 'Simulasi perubahan suhu tubuh pasien' },
            { icon: '💓', title: 'Sensor Pulsa', desc: 'Simulasi denyut nadi dan ritme jantung' },
            { icon: '📶', title: 'WiFi Module', desc: 'Koneksi real-time antara manekin dan aplikasi' },
            { icon: '🔋', title: 'Battery Pack', desc: 'Daya portabel untuk mobilitas manekin' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-nerva-gray rounded-nerva-sm">
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <div>
                <p className="font-semibold text-nerva-navy">{item.title}</p>
                <p className="text-sm text-nerva-darkgray">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Blueprint Button */}
      <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
        📄 Lihat Blueprint Teknis
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-nerva p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-bold text-nerva-navy mb-4">Blueprint Teknis N-Sync</h2>
            
            <div className="space-y-4 text-sm">
              <div>
                <h3 className="font-bold text-nerva-royal mb-2">Hardware</h3>
                <ul className="list-disc pl-5 text-nerva-darkgray space-y-1">
                  <li>Microcontroller: ESP32-WROOM-32</li>
                  <li>Pressure Sensor: FSR402 (Force Sensitive Resistor)</li>
                  <li>Accelerometer: MPU6050 (6-axis)</li>
                  <li>Temperature Sensor: DS18B20</li>
                  <li>Pulse Sensor: MAX30102</li>
                  <li>Communication: WiFi 802.11 b/g/n</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-nerva-royal mb-2">Software</h3>
                <ul className="list-disc pl-5 text-nerva-darkgray space-y-1">
                  <li>Firmware: Arduino/PlatformIO (C++)</li>
                  <li>Protocol: MQTT over WebSocket</li>
                  <li>Backend: Node.js + Socket.IO</li>
                  <li>Frontend: React (NERVA App)</li>
                  <li>Data Format: JSON streaming</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-nerva-royal mb-2">Spesifikasi Performa</h3>
                <ul className="list-disc pl-5 text-nerva-darkgray space-y-1">
                  <li>Latency: {"<"} 100ms sensor-to-screen</li>
                  <li>Sampling Rate: 50Hz (pressure), 100Hz (accelerometer)</li>
                  <li>Battery Life: 8 jam continuous use</li>
                  <li>Range: 30 meter WiFi</li>
                </ul>
              </div>
            </div>

            <button onClick={() => setShowModal(false)} className="btn-primary mt-6 w-full">Tutup</button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default NSync;
