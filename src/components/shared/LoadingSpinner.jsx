const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-nerva-light border-t-nerva-royal animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-nerva-teal animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
