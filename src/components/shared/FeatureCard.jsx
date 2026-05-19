import { HiLockClosed } from 'react-icons/hi';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon, nama, deskripsi, progress = 0, locked = false, onClick, color = 'nerva-royal' }) => {
  return (
    <motion.div
      whileHover={!locked ? { y: -4, scale: 1.02 } : {}}
      whileTap={!locked ? { scale: 0.98 } : {}}
      onClick={!locked ? onClick : undefined}
      className={`relative bg-white rounded-nerva p-6 shadow-nerva border border-nerva-light 
                  transition-all duration-200 ${locked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:shadow-nerva-lg'}`}
    >
      {locked && (
        <div className="absolute inset-0 bg-nerva-navy/5 rounded-nerva flex items-center justify-center z-10">
          <div className="bg-nerva-navy/80 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
            <HiLockClosed /> Terkunci
          </div>
        </div>
      )}
      
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-nerva-navy text-lg mb-1">{nama}</h3>
      <p className="text-nerva-darkgray text-sm mb-4 line-clamp-2">{deskripsi}</p>
      
      {progress > 0 && !locked && (
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-nerva-darkgray">Progress</span>
            <span className="font-semibold text-nerva-royal">{progress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default FeatureCard;
