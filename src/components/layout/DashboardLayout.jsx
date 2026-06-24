import { Outlet, NavLink, useLocation } from 'react-router-dom';
import Sidebar from '../shared/Sidebar';
import Topbar from '../shared/Topbar';
import { useAuthStore } from '../../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiHome, HiBeaker, HiMap, HiLightningBolt, 
  HiClipboardList, HiFire, HiChartBar, HiUser 
} from 'react-icons/hi';

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.2, ease: 'easeOut' }
};

const DashboardLayout = () => {
  const { user } = useAuthStore();
  const location = useLocation();

  const mobileLinks = user?.role === 'dosen'
    ? [
        { to: '/dosen/home', icon: HiHome, label: 'Home' },
        { to: '/dosen/ntrack', icon: HiChartBar, label: 'Track' },
        { to: '/dosen/profil', icon: HiUser, label: 'Profil' },
      ]
    : [
        { to: '/dashboard/home', icon: HiHome, label: 'Home' },
        { to: '/dashboard/nlabs', icon: HiBeaker, label: 'Labs' },
        { to: '/dashboard/nrush', icon: HiFire, label: 'Rush' },
        { to: '/dashboard/nsmart', icon: HiLightningBolt, label: 'Smart' },
        { to: '/dashboard/ntrack', icon: HiChartBar, label: 'Track' },
      ];

  return (
    <div className="min-h-screen bg-nerva-gray">
      <Sidebar />
      <Topbar />
      
      {/* Main Content with Page Transitions */}
      <main className="ml-64 mt-16 p-6 min-h-[calc(100vh-4rem)] 
                        max-md:ml-0 max-md:pb-20 max-md:p-4">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} {...pageTransition}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-nerva-light 
                      h-16 flex items-center justify-around md:hidden z-50 
                      safe-bottom backdrop-blur-md bg-white/95">
        {mobileLinks.map((link) => {
          const active = location.pathname.startsWith(link.to);
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors
                         ${active ? 'text-nerva-royal' : 'text-nerva-darkgray'}`}
            >
              <Icon className="text-xl" />
              <span className="text-[10px] font-medium">{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default DashboardLayout;
