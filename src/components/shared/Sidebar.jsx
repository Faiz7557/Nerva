import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useProgressStore } from '../../store/progressStore';
import { useGamificationStore } from '../../store/gamificationStore';
import { 
  HiHome, HiBeaker, HiMap, HiLightningBolt, HiLink, 
  HiClipboardList, HiFire, HiSparkles, HiChartBar, 
  HiUser, HiLogout, HiLockClosed, HiAcademicCap, HiLightBulb 
} from 'react-icons/hi';

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const { fiturUnlocked } = useProgressStore();
  const { xp, getLevel, getLevelProgress } = useGamificationStore();
  const navigate = useNavigate();
  const location = useLocation();

  const level = getLevel();
  const progress = getLevelProgress();

  const mahasiswaLinks = [
    { to: '/dashboard/home', label: 'Home', icon: HiHome, fitur: null },
    { to: '/dashboard/nlabs', label: 'N-Labs', icon: HiBeaker, fitur: 'nlabs' },
    { to: '/dashboard/npath', label: 'N-Path', icon: HiMap, fitur: 'npath' },
    { to: '/dashboard/nsmart', label: 'N-Smart', icon: HiLightningBolt, fitur: 'nsmart' },
    { to: '/dashboard/nsync', label: 'N-Sync', icon: HiLink, fitur: 'nsync' },
    { to: '/dashboard/ncase', label: 'N-Case', icon: HiClipboardList, fitur: 'ncase' },
    { to: '/dashboard/nrush', label: 'N-Rush', icon: HiFire, fitur: 'nrush' },
    { to: '/dashboard/ngrade', label: 'N-Grade', icon: HiAcademicCap, fitur: null },
    { to: '/dashboard/ndc', label: 'N-DC', icon: HiLightBulb, fitur: null },
    { to: '/dashboard/nsense', label: 'N-Sense', icon: HiSparkles, fitur: 'nsense' },
    { to: '/dashboard/ntrack', label: 'N-Track', icon: HiChartBar, fitur: 'ntrack' },
    { to: '/dashboard/profil', label: 'Profil', icon: HiUser, fitur: null },
  ];

  const dosenLinks = [
    { to: '/dosen/home', label: 'Home Dosen', icon: HiHome, fitur: null },
    { to: '/dosen/ntrack', label: 'N-Track Dosen', icon: HiChartBar, fitur: null },
    { to: '/dosen/ntrack-grade', label: 'N-Grade Recap', icon: HiAcademicCap, fitur: null },
    { to: '/dosen/profil', label: 'Profil', icon: HiUser, fitur: null },
  ];

  const links = user?.role === 'dosen' ? dosenLinks : mahasiswaLinks;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-nerva-navy flex flex-col z-50 
                       max-md:hidden overflow-y-auto">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-nerva-blue/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nerva-royal to-nerva-teal 
                          flex items-center justify-center text-white font-bold text-lg">
            N
          </div>
          <div>
            <h1 className="text-white font-bold text-xl tracking-wide">NERVA</h1>
            <p className="text-nerva-darkgray text-xs">Virtual Academy</p>
          </div>
        </div>

        {/* XP Level Bar (mahasiswa only) */}
        {user?.role !== 'dosen' && (
          <div className="mt-4 bg-nerva-blue/20 rounded-nerva-sm p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-nerva-darkgray flex items-center gap-1">
                {level.icon} <span className="font-semibold text-white">{level.nama}</span>
              </span>
              <span className="text-xs text-nerva-teal font-mono">{xp} XP</span>
            </div>
            <div className="w-full bg-nerva-blue/30 rounded-full h-1.5">
              <div className="h-1.5 rounded-full bg-gradient-to-r from-nerva-teal to-nerva-cyan transition-all duration-500"
                style={{ width: `${progress}%` }} />
            </div>
            <p className="text-[10px] text-nerva-darkgray mt-1">
              Level {level.level} • {level.max === Infinity ? 'MAX' : `${level.max - xp} XP ke level ${level.level + 1}`}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => {
          const locked = link.fitur && !fiturUnlocked[link.fitur];
          const active = isActive(link.to);
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={locked ? '#' : link.to}
              onClick={(e) => locked && e.preventDefault()}
              className={`flex items-center gap-3 px-4 py-3 rounded-nerva-sm transition-all duration-150 
                         font-medium relative group ${
                active
                  ? 'bg-nerva-royal/20 text-white border-l-4 border-nerva-teal'
                  : locked
                    ? 'text-nerva-darkgray/50 cursor-not-allowed'
                    : 'text-nerva-darkgray hover:bg-nerva-blue/20 hover:text-white cursor-pointer'
              }`}
            >
              <Icon className="text-lg flex-shrink-0" />
              <span className="text-sm">{link.label}</span>
              {locked && (
                <HiLockClosed className="ml-auto text-xs text-nerva-darkgray/50" />
              )}
              {active && (
                <div className="absolute right-2 w-2 h-2 rounded-full bg-nerva-teal" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="px-3 pb-4 border-t border-nerva-blue/30 pt-4 space-y-2">
        <div className="flex items-center gap-3 px-4 py-2">
          <div className="w-8 h-8 rounded-full bg-nerva-royal flex items-center justify-center 
                          text-white text-sm font-semibold">
            {user?.nama?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.nama || 'User'}</p>
            <p className="text-nerva-darkgray text-xs capitalize">{user?.role || 'mahasiswa'}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-nerva-sm text-red-400 
                     hover:bg-red-500/10 transition-all duration-150 cursor-pointer font-medium w-full"
        >
          <HiLogout className="text-lg" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
