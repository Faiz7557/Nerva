const ProgressBar = ({ progress = 0, label, showPercentage = true, color = 'default', size = 'md' }) => {
  const sizes = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const colors = {
    default: 'bg-gradient-to-r from-nerva-royal to-nerva-teal',
    green: 'bg-nerva-green',
    red: 'bg-nerva-red',
    yellow: 'bg-nerva-yellow',
    teal: 'bg-nerva-teal',
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm font-medium text-nerva-navy">{label}</span>}
          {showPercentage && <span className="text-sm font-semibold text-nerva-royal">{Math.round(progress)}%</span>}
        </div>
      )}
      <div className={`w-full bg-nerva-light rounded-full ${sizes[size]}`}>
        <div
          className={`${sizes[size]} rounded-full ${colors[color]} transition-all duration-700 ease-out`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
