function Preloader() {
  return (
    <div className="preloader">
      <div className="spinner" />
      <style>{`
        .preloader {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--white);
          z-index: 99999;
        }
        .spinner {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: 3px solid var(--light-gray);
          border-top-color: var(--primary);
          animation: spin 0.9s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Preloader;
