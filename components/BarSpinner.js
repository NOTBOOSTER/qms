const BarSpinner = () => {
  return (
    <div className="flex items-center justify-center gap-1 h-full">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="w-3 h-9 bg-black animate-pulse"
          style={{
            animationDelay: `${i * 0.15}s`,
          }}
        ></div>
      ))}
    </div>
  );
};

export default BarSpinner;
