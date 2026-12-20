import React from 'react';

const Button = ({ className = 'table-action', children, ...props }) => (
  <button type="button" className={className} {...props}>
    {children}
  </button>
);

export default Button;
