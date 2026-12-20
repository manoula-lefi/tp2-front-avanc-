import React from 'react';
import '../../styles/Charts.css';
import '../../styles/Tables.css';
import '../../styles/Map.css';

// variant : 'chart', 'table' ou 'map' (choisit les styles correspondants)
const Card = ({ title, actions, variant = 'chart', children }) => (
  <section className={`${variant}-wrapper`}>
    <div className={`${variant}-header`}>
      <h2 className={`${variant}-title`}>{title}</h2>
      {actions}
    </div>
    {children}
  </section>
);

export default Card;
