import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { HiUser, HiMail, HiLockClosed, HiIdentification, HiAcademicCap } from 'react-icons/hi';
import toast, { Toaster } from 'react-hot-toast';

const RegisterPage = () => {
  const [form, setForm] = useState({
    nama: '', nim: '', institusi: '', email: '', password: '', konfirmasi: '', role: 'mahasiswa'
  });
  const { loginMock } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    if (!form.nama || !form.email || !form.password) {
      toast.error('Mohon lengkapi semua field');
      return;
    }
    if (form.password !== form.konfirmasi) {
      toast.error('Password tidak cocok');
      return;
    }
    loginMock(form.role);
    toast.success('Registrasi berhasil!');
    navigate(form.role === 'mahasiswa' ? '/dashboard/home' : '/dosen/home');
  };

  return (
    <>
      <Toaster position="top-center" />
      <div>
        <h2 className="text-3xl font-bold text-nerva-navy mb-2">Daftar NERVA</h2>
        <p className="text-nerva-darkgray mb-6">Mulai perjalanan klinis kamu sekarang</p>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-1">Nama Lengkap</label>
            <div className="relative">
              <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
              <input name="nama" placeholder="Nama lengkap" value={form.nama} onChange={handleChange} className="input-field pl-11" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-1">NIM / NIP</label>
            <div className="relative">
              <HiIdentification className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
              <input name="nim" placeholder="Nomor induk" value={form.nim} onChange={handleChange} className="input-field pl-11" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-1">Institusi</label>
            <div className="relative">
              <HiAcademicCap className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
              <input name="institusi" placeholder="Universitas" value={form.institusi} onChange={handleChange} className="input-field pl-11" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-1">Email</label>
            <div className="relative">
              <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
              <input name="email" type="email" placeholder="email@kampus.ac.id" value={form.email} onChange={handleChange} className="input-field pl-11" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-nerva-navy mb-1">Password</label>
              <div className="relative">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
                <input name="password" type="password" placeholder="••••••" value={form.password} onChange={handleChange} className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-nerva-navy mb-1">Konfirmasi</label>
              <div className="relative">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray" />
                <input name="konfirmasi" type="password" placeholder="••••••" value={form.konfirmasi} onChange={handleChange} className="input-field pl-11" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-nerva-navy mb-2">Peran</label>
            <div className="flex gap-3">
              {['mahasiswa', 'dosen'].map((role) => (
                <button key={role} type="button"
                  onClick={() => setForm({ ...form, role })}
                  className={`flex-1 py-3 rounded-nerva-sm font-semibold text-sm transition-all 
                             ${form.role === role
                              ? 'bg-nerva-royal text-white shadow-nerva'
                              : 'bg-nerva-light text-nerva-darkgray hover:bg-nerva-light'}`}>
                  {role === 'mahasiswa' ? '👨‍🎓 Mahasiswa' : '👩‍🏫 Dosen'}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full mt-2">
            Daftar Sekarang
          </button>
        </form>

        <p className="text-center text-sm text-nerva-darkgray mt-6">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-nerva-royal font-semibold hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </>
  );
};

export default RegisterPage;
