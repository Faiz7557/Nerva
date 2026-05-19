import { HiTrendingUp, HiTrendingDown, HiMinus } from 'react-icons/hi';

const StatCard = ({ label, nilai, icon: Icon, trend, color = 'nerva-royal' }) => {
  const trendIcons = {
    naik: <HiTrendingUp className="text-nerva-green" />,
    turun: <HiTrendingDown className="text-nerva-red" />,
    stabil: <HiMinus className="text-nerva-darkgray" />
  };

  const colorMap = {
    'nerva-royal': 'from-nerva-royal to-nerva-blue',
    'nerva-teal': 'from-nerva-teal to-nerva-cyan',
    'nerva-green': 'from-nerva-green to-emerald-400',
    'nerva-red': 'from-nerva-red to-red-400',
    'nerva-yellow': 'from-nerva-yellow to-amber-400',
  };

  return (
    <div className="bg-white rounded-nerva p-5 shadow-nerva border border-nerva-light">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color] || colorMap['nerva-royal']} 
                        flex items-center justify-center text-white`}>
          {Icon && <Icon className="text-lg" />}
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-sm">
            {trendIcons[trend]}
            <span className="text-xs text-nerva-darkgray capitalize">{trend}</span>
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-nerva-navy">{nilai}</p>
      <p className="text-sm text-nerva-darkgray mt-1">{label}</p>
    </div>
  );
};

export default StatCard;
