import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ children, to, onClick, type = 'button', variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium transition-all duration-300 shadow-sm rounded-md';
  
  const variants = {
    primary: 'bg-cafe-charcoal text-cafe-cream hover:bg-cafe-brown focus:ring-2 focus:ring-offset-2 focus:ring-cafe-charcoal',
    secondary: 'bg-transparent text-cafe-charcoal border-cafe-charcoal hover:bg-cafe-charcoal hover:text-cafe-cream',
    accent: 'bg-cafe-caramel text-white hover:bg-opacity-90',
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
