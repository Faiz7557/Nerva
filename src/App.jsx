import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { Toaster } from 'react-hot-toast';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';
import AuthLayout from './components/layout/AuthLayout';

// Pages
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';

// Mahasiswa Pages
import HomeMahasiswa from './pages/Dashboard/Mahasiswa/HomeMahasiswa';
import NLabs from './pages/Dashboard/Mahasiswa/NLabs';
import NLabsDetail from './pages/Dashboard/Mahasiswa/NLabsDetail';
import NPath from './pages/Dashboard/Mahasiswa/NPath';
import NPathDetail from './pages/Dashboard/Mahasiswa/NPathDetail';
import NSmart from './pages/Dashboard/Mahasiswa/NSmart';
import NSmartSimulasi from './pages/Dashboard/Mahasiswa/NSmartSimulasi';
import NSync from './pages/Dashboard/Mahasiswa/NSync';
import NSyncSimulasi from './pages/Dashboard/Mahasiswa/NSyncSimulasi';
import NCase from './pages/Dashboard/Mahasiswa/NCase';
import NCaseAktif from './pages/Dashboard/Mahasiswa/NCaseAktif';
import NCaseHasil from './pages/Dashboard/Mahasiswa/NCaseHasil';
import NRush from './pages/Dashboard/Mahasiswa/NRush';
import NRushGame from './pages/Dashboard/Mahasiswa/NRushGame';
import NGrade from './pages/Dashboard/Mahasiswa/NGrade';
import NGradeAssessment from './pages/Dashboard/Mahasiswa/NGradeAssessment';
import NGradeHasil from './pages/Dashboard/Mahasiswa/NGradeHasil';
import NDC from './pages/Dashboard/Mahasiswa/NDC';
import NDCDetail from './pages/Dashboard/Mahasiswa/NDCDetail';
import NSense from './pages/Dashboard/Mahasiswa/NSense';
import NTrack from './pages/Dashboard/Mahasiswa/NTrack';

// Dosen Pages
import HomeDosen from './pages/Dashboard/Dosen/HomeDosen';
import NTrackDosen from './pages/Dashboard/Dosen/NTrackDosen';
import NTrackDosenGrade from './pages/Dashboard/Dosen/NTrackDosenGrade';
import DetailMahasiswa from './pages/Dashboard/Dosen/DetailMahasiswa';

// Shared Pages
import ProfilPage from './pages/Dashboard/Shared/ProfilPage';

// AI Components
import AITutorChat from './components/ai/AITutorChat';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to={user?.role === 'dosen' ? '/dosen/home' : '/dashboard/home'} replace />;
  }

  return children;
};

function App() {
  const { isAuthenticated, user } = useAuthStore();
  const showAITutor = isAuthenticated && user?.role === 'mahasiswa';

  return (
    <BrowserRouter>
      <Toaster position="top-center" toastOptions={{
        style: {
          borderRadius: '10px',
          background: '#0A1628',
          color: '#fff',
        }
      }} />

      {/* AI Tutor Chat — visible on all mahasiswa pages */}
      {showAITutor && <AITutorChat />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Mahasiswa Dashboard */}
        <Route path="/dashboard" element={
          <ProtectedRoute requiredRole="mahasiswa">
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          <Route path="home" element={<HomeMahasiswa />} />
          <Route path="nlabs" element={<NLabs />} />
          <Route path="nlabs/:id" element={<NLabsDetail />} />
          <Route path="npath" element={<NPath />} />
          <Route path="npath/:id" element={<NPathDetail />} />
          <Route path="nsmart" element={<NSmart />} />
          <Route path="nsmart/:id" element={<NSmartSimulasi />} />
          <Route path="nsync" element={<NSync />} />
          <Route path="nsync/simulasi/:id" element={<NSyncSimulasi />} />
          <Route path="ncase" element={<NCase />} />
          <Route path="ncase/:id" element={<NCaseAktif />} />
          <Route path="ncase/:id/hasil" element={<NCaseHasil />} />
          <Route path="nrush" element={<NRush />} />
          <Route path="nrush/game" element={<NRushGame />} />
          <Route path="ngrade" element={<NGrade />} />
          <Route path="ngrade/assessment" element={<NGradeAssessment />} />
          <Route path="ngrade/hasil" element={<NGradeHasil />} />
          <Route path="ndc" element={<NDC />} />
          <Route path="ndc/:id" element={<NDCDetail />} />
          <Route path="nsense" element={<NSense />} />
          <Route path="ntrack" element={<NTrack />} />
          <Route path="profil" element={<ProfilPage />} />
        </Route>

        {/* Dosen Dashboard */}
        <Route path="/dosen" element={
          <ProtectedRoute requiredRole="dosen">
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dosen/home" replace />} />
          <Route path="home" element={<HomeDosen />} />
          <Route path="ntrack" element={<NTrackDosen />} />
          <Route path="ntrack-grade" element={<NTrackDosenGrade />} />
          <Route path="mahasiswa/:id" element={<DetailMahasiswa />} />
          <Route path="profil" element={<ProfilPage />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
