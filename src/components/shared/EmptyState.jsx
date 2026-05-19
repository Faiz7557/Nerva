const EmptyState = ({ icon = '📋', judul, deskripsi, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-nerva-navy mb-2">{judul}</h3>
      <p className="text-nerva-darkgray max-w-md mb-6">{deskripsi}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
