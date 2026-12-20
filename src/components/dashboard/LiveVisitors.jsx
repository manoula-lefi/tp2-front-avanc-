import React, { useEffect, useState } from 'react';

// Visiteurs en ligne : simulation d'un flux temps réel (mise à jour toutes les 3 s)
const LiveVisitors = () => {
  const [count, setCount] = useState(128);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => Math.min(180, Math.max(80, c + Math.round((Math.random() - 0.5) * 14))));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="live-badge">
      <span className="live-dot" />
      <span>
        <strong>{count}</strong> visiteurs en ligne (simulé)
      </span>
    </div>
  );
};

export default LiveVisitors;
