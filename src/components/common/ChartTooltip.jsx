import React from 'react';

// Infobulle commune à tous les graphiques
const ChartTooltip = ({ active, payload, label, format }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      {label !== undefined && <p className="tooltip-date">{label}</p>}
      {payload.map((entry) => (
        <p key={entry.name} className="tooltip-item">
          {entry.name} : <strong>{format(entry.value)}</strong>
        </p>
      ))}
    </div>
  );
};

export default ChartTooltip;
