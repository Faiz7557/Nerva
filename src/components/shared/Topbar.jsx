import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useNotificationStore } from '../../store/notificationStore';
import { HiBell, HiChevronRight, HiCheck, HiX, HiSparkles } from 'react-icons/hi';
import { getAIConfig } from '../../services/aiService';

const pageTitles = {
  '/dashboard/home': 'Dashboard',
  '/dashboard/nlabs/library': 'N-LABS — Smart Clinical Library',
  '/dashboard/nlabs/procedure': 'N-LABS — Interactive Clinical Procedure Guide',
  '/dashboard/nlabs/simulation': 'N-LABS — Adaptive Virtual Skill Simulation',
  '/dashboard/nlabs': 'N-LABS — Integrated Simulation Learning',
  '/dashboard/nsync': 'N-SYNC — Low-Cost Hybrid Simulation',
  '/dashboard/nsmart/feedback': 'N-SMART — AI Learning Support',
  '/dashboard/nsmart': 'N-SMART — Adaptive Clinical Case Training',
  '/dashboard/nrush': 'N-RUSH — Immersive Emergency Reality',
  '/dashboard/ndc': 'NERVA Digital Center',
  '/dashboard/ngrade': 'N-GRADE — Competency Recognition',
  '/dashboard/ntrack': 'N-TRACK — Competency Analytics',
  '/dashboard/profil': 'Profil Saya',
  '/dosen/home': 'Dashboard Dosen',
  '/dosen/ntrack': 'N-Track — Monitoring Mahasiswa',
  '/dosen/mahasiswa': 'Detail Mahasiswa',
  '/dosen/profil': 'Profil Saya',
};

const Topbar = () => {
  const { user } = useAuthStore();
  const { notifications, unreadCount, markAsRead, markAllRead } = useNotificationStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);
  const dropdownRef = useRef(null);

  const [aiConfig, setAiConfig] = useState({ isOnline: false, modelName: '' });

  const count = unreadCount();

  useEffect(() => {
    const updateConfig = () => {
      const current = getAIConfig();
      setAiConfig(current);
    };
    updateConfig();
    window.addEventListener('nerva_ai_config_updated', updateConfig);
    return () => window.removeEventListener('nerva_ai_config_updated', updateConfig);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowNotif(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const getTitle = () => {
    const path = location.pathname;
    for (const [key, value] of Object.entries(pageTitles)) {
      if (path.startsWith(key)) return value;
    }
    return 'NERVA';
  };

  const getBreadcrumb = () => {
    const parts = location.pathname.split('/').filter(Boolean);
    return parts.map((p, i) => (
      <span key={i} className="flex items-center gap-1 text-xs">
        {i > 0 && <HiChevronRight className="text-nerva-darkgray" />}
        <span className={i === parts.length - 1 ? 'text-nerva-royal font-medium' : 'text-nerva-darkgray'}>
          {p.charAt(0).toUpperCase() + p.slice(1)}
        </span>
      </span>
    ));
  };

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-white border-b border-nerva-light 
                        flex items-center justify-between px-6 z-40 max-md:left-0">
      <div>
        <h2 className="text-lg font-bold text-nerva-navy">{getTitle()}</h2>
        <div className="flex items-center gap-1 mt-0.5">
          {getBreadcrumb()}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* AI Status Indicator */}
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('nerva_open_ai_settings'))}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all text-left
            ${aiConfig.isOnline 
              ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-500/30' 
              : 'bg-amber-500/10 text-amber-600 border-amber-500/20 hover:bg-amber-500/20 hover:border-amber-500/30'}`}
          title="NERVA AI Configuration Manager"
        >
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${aiConfig.isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
          <span className="hidden sm:inline">
            {aiConfig.isOnline ? `AI Online (${aiConfig.modelName})` : 'AI Local Mode'}
          </span>
          <span className="sm:hidden font-bold">🤖</span>
        </button>

        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative p-2 rounded-nerva-sm hover:bg-nerva-light transition-colors">
            <HiBell className="text-xl text-nerva-darkgray" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-nerva-red rounded-full
                               flex items-center justify-center text-white text-[10px] font-bold px-1">
                {count}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-nerva shadow-nerva-lg border border-nerva-light 
                            overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
              <div className="p-4 border-b border-nerva-light flex items-center justify-between">
                <h3 className="font-bold text-nerva-navy text-sm">Notifikasi</h3>
                {count > 0 && (
                  <button onClick={() => markAllRead()}
                    className="text-xs text-nerva-royal hover:text-nerva-blue flex items-center gap-1">
                    <HiCheck /> Tandai semua dibaca
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center">
                    <span className="text-3xl block mb-2">🔔</span>
                    <p className="text-sm text-nerva-darkgray">Belum ada notifikasi</p>
                  </div>
                ) : (
                  notifications.slice(0, 8).map((notif) => (
                    <button key={notif.id}
                      onClick={() => {
                        markAsRead(notif.id);
                        if (notif.link) navigate(notif.link);
                        setShowNotif(false);
                      }}
                      className={`w-full text-left p-3 border-b border-nerva-light/50 hover:bg-nerva-gray transition-colors
                                 ${!notif.dibaca ? 'bg-nerva-light/30' : ''}`}>
                      <div className="flex items-start gap-3">
                        <span className="text-xl flex-shrink-0">{notif.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${!notif.dibaca ? 'font-semibold text-nerva-navy' : 'text-nerva-darkgray'}`}>
                            {notif.judul}
                          </p>
                          <p className="text-xs text-nerva-darkgray mt-0.5 line-clamp-2">{notif.pesan}</p>
                          <p className="text-[10px] text-nerva-darkgray mt-1">{notif.waktu}</p>
                        </div>
                        {!notif.dibaca && (
                          <span className="w-2 h-2 rounded-full bg-nerva-royal flex-shrink-0 mt-2" />
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-nerva-royal to-nerva-teal 
                          flex items-center justify-center text-white font-semibold text-sm">
            {user?.nama?.charAt(0) || 'U'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-nerva-navy">{user?.nama || 'User'}</p>
            <p className="text-xs text-nerva-darkgray">{user?.institusi || ''}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
