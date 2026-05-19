import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { HiMail, HiLockClosed, HiArrowRight } from 'react-icons/hi';
import toast, { Toaster } from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginMock } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Mohon isi email dan password');
      return;
    }
    loginMock('mahasiswa');
    toast.success('Login berhasil!');
    navigate('/dashboard/home');
  };

  const handleDemoLogin = (role) => {
    loginMock(role);
    toast.success(`Login sebagai ${role} berhasil!`);
    navigate(role === 'mahasiswa' ? '/dashboard/home' : '/dosen/home');
  };

  return (
    <>
      <Toaster position="top-center" />
      <div>
        <h2 className="text-3xl font-bold text-nerva-navy mb-2">Masuk ke NERVA</h2>
        <p className="text-nerva-darkgray mb-8">Lanjutkan perjalanan klinis kamu</p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-1.5">Email</label>
            <div className="relative">
              <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
              <input
                type="email" placeholder="nama@email.com"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="input-field pl-11"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-1.5">Password</label>
            <div className="relative">
              <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
              <input
                type="password" placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-11"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
            Masuk <HiArrowRight />
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-nerva-light" /></div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-nerva-darkgray">atau coba demo</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button onClick={() => handleDemoLogin('mahasiswa')}
              className="bg-nerva-light text-nerva-royal px-4 py-3 rounded-nerva-sm font-semibold 
                         hover:bg-nerva-royal hover:text-white transition-all text-sm">
              👨‍🎓 Demo Mahasiswa
            </button>
            <button onClick={() => handleDemoLogin('dosen')}
              className="bg-nerva-light text-nerva-blue px-4 py-3 rounded-nerva-sm font-semibold 
                         hover:bg-nerva-blue hover:text-white transition-all text-sm">
              👩‍🏫 Demo Dosen
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-nerva-darkgray mt-8">
          Belum punya akun?{' '}
          <Link to="/register" className="text-nerva-royal font-semibold hover:underline">
            Daftar Sekarang
          </Link>
        </p>
      </div>
    </>
  );
};

export default LoginPage;
