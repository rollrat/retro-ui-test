const BackgroundGrid = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        backgroundImage: `
          radial-gradient(circle, rgba(0, 255, 163, 0.15) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        backgroundPosition: "0 0",
      }}
    >
      {/* Vignette effect */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 0%, rgba(5, 5, 5, 0.8) 100%)
          `,
        }}
      />
    </div>
  );
};

export default BackgroundGrid;
