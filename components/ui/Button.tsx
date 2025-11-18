
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = '',
  variant = 'primary',
  disabled = false,
}) => {
  const baseStyles = 'w-full font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D1117]';
  
  const variantStyles = {
    primary: `bg-[#00A9C0] text-white shadow-[0_0_15px_rgba(0,169,192,0.6)] hover:bg-[#00C2DC] hover:shadow-[0_0_25px_rgba(0,169,192,0.8)] disabled:bg-gray-600 disabled:shadow-none disabled:cursor-not-allowed`,
    secondary: 'bg-transparent border-2 border-[#00A9C0] text-[#00A9C0] hover:bg-[#00A9C0]/10 disabled:border-gray-600 disabled:text-gray-500 disabled:cursor-not-allowed',
    danger: 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.6)] hover:bg-red-700 hover:shadow-[0_0_25px_rgba(220,38,38,0.8)]',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
