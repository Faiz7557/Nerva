import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { materiList, kategoriMateri } from '../../../data/mockMateri';
import { useProgress } from '../../../hooks/useProgress';
import { HiSearch, HiBookmark, HiBookmarkAlt } from 'react-icons/hi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const NLabs = () => {
  const [search, setSearch] = useState('');
  const [kategori, setKategori] = useState('Semua');
  const { isBookmarked, toggleBookmark } = useProgress();
  const navigate = useNavigate();

  const filtered = materiList.filter(m => {
    const matchSearch = m.judul.toLowerCase().includes(search.toLowerCase()) ||
                       m.ringkasan.toLowerCase().includes(search.toLowerCase());
    const matchKategori = kategori === 'Semua' || m.kategori === kategori;
    return matchSearch && matchKategori;
  });

  const bookmarked = materiList.filter(m => isBookmarked(m.id));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="section-title">📚 N-Labs — Perpustakaan Klinis Cerdas</h1>
        <p className="section-subtitle">Akses materi keperawatan tervalidasi dari sumber terpercaya</p>
      </div>

      {/* Search */}
      <div className="relative max-w-xl">
        <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-nerva-darkgray text-lg" />
        <input
          type="text" placeholder="Cari materi klinis..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          className="input-field pl-11 text-base"
        />
      </div>

      {/* Kategori Filter */}
      <div className="flex flex-wrap gap-2">
        {kategoriMateri.map((kat) => (
          <button key={kat}
            onClick={() => setKategori(kat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                       ${kategori === kat
                        ? 'bg-nerva-royal text-white shadow-nerva'
                        : 'bg-white text-nerva-darkgray border border-nerva-light hover:border-nerva-royal'}`}>
            {kat}
          </button>
        ))}
      </div>

      {/* Materi Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">
        {filtered.map((materi, i) => (
          <motion.div key={materi.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="card-hover group relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                const wasBookmarked = isBookmarked(materi.id);
                toggleBookmark(materi.id);
                toast(wasBookmarked ? '🔖 Bookmark dihapus' : '📌 Ditambahkan ke bookmark', {
                  icon: wasBookmarked ? '🗑️' : '⭐',
                });
              }}
              className="absolute top-4 right-4 text-xl text-nerva-darkgray hover:text-nerva-yellow transition-colors">
              {isBookmarked(materi.id) ? <HiBookmark className="text-nerva-yellow" /> : <HiBookmarkAlt />}
            </button>

            <div className="text-4xl mb-3">{materi.icon}</div>
            <span className="text-xs font-semibold text-nerva-royal bg-nerva-light px-2 py-0.5 rounded-full">
              {materi.kategori}
            </span>
            <h3 className="font-bold text-nerva-navy mt-2 mb-1 pr-8">{materi.judul}</h3>
            <p className="text-sm text-nerva-darkgray line-clamp-2 mb-4">{materi.ringkasan}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-nerva-darkgray">✅ {materi.validasi}</span>
              <button onClick={() => navigate(`/dashboard/nlabs/${materi.id}`)}
                className="text-nerva-royal text-sm font-semibold hover:underline">
                Baca →
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-nerva-darkgray text-lg">Tidak ada materi ditemukan</p>
        </div>
      )}

      {/* Bookmark Section */}
      {bookmarked.length > 0 && (
        <div>
          <h2 className="section-title">🔖 Bookmark Saya</h2>
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">
            {bookmarked.map((materi) => (
              <div key={materi.id} className="card-hover" onClick={() => navigate(`/dashboard/nlabs/${materi.id}`)}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{materi.icon}</span>
                  <div>
                    <h3 className="font-bold text-nerva-navy">{materi.judul}</h3>
                    <p className="text-xs text-nerva-darkgray">{materi.kategori}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NLabs;
