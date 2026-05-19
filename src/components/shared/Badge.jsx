const Badge = ({ tipe = 'biru', teks }) => {
  const styles = {
    merah: 'bg-red-100 text-nerva-red',
    kuning: 'bg-yellow-100 text-nerva-yellow',
    hijau: 'bg-green-100 text-nerva-green',
    biru: 'bg-blue-100 text-nerva-royal',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-block ${styles[tipe] || styles.biru}`}>
      {teks}
    </span>
  );
};

export default Badge;
