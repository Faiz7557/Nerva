export const getGreeting = () => {
  const jam = new Date().getHours();
  if (jam < 12) return "Selamat Pagi";
  if (jam < 15) return "Selamat Siang";
  if (jam < 18) return "Selamat Sore";
  return "Selamat Malam";
};

export const formatTimer = (detik) => {
  const m = Math.floor(detik / 60).toString().padStart(2, '0');
  const s = (detik % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export const getTriaseBadge = (prioritas) => {
  const map = {
    merah: { label: "MERAH", color: "bg-red-500 text-white" },
    kuning: { label: "KUNING", color: "bg-yellow-400 text-black" },
    hijau: { label: "HIJAU", color: "bg-green-500 text-white" },
    hitam: { label: "HITAM", color: "bg-gray-900 text-white" }
  };
  return map[prioritas] || map.hijau;
};

export const getSkorLabel = (skor) => {
  if (skor >= 85) return { label: "Sangat Baik", color: "text-green-600" };
  if (skor >= 70) return { label: "Baik", color: "text-blue-600" };
  if (skor >= 55) return { label: "Cukup", color: "text-yellow-600" };
  return { label: "Perlu Latihan", color: "text-red-600" };
};
