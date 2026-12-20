import React from 'react';
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartTooltip from '../common/ChartTooltip';

// Barres horizontales, valeur affichée à côté de chaque barre.
// Les valeurs négatives sont dessinées dans une autre couleur.
const HorizontalBars = ({ data, name, format }) => {
  // Étiquette toujours à droite de la barre, même si elle part vers la gauche
  const renderLabel = ({ x, y, width, height, value }) => (
    <text x={Math.max(x, x + width) + 6} y={y + height / 2} dy="0.35em" fontSize={12} fill="var(--axis)">
      {format(value)}
    </text>
  );

  return (
    <ResponsiveContainer width="100%" height={data.length * 44 + 10}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 64, left: 0, bottom: 0 }}>
        <XAxis type="number" hide domain={[(min) => Math.min(0, min), 'dataMax']} />
        <YAxis
          type="category"
          dataKey="label"
          width={130}
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: 'var(--axis)' }}
        />
        <Tooltip cursor={{ fill: 'var(--grid)', opacity: 0.4 }} content={<ChartTooltip format={format} />} />
        <Bar dataKey="value" name={name} barSize={20} radius={[0, 4, 4, 0]} isAnimationActive={false}>
          {data.map((d) => (
            <Cell key={d.label} fill={d.value < 0 ? 'var(--c4)' : 'var(--c1)'} />
          ))}
          <LabelList dataKey="value" content={renderLabel} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default HorizontalBars;
