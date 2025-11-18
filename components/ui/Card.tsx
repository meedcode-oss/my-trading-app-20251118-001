
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      className={`bg-[#161B22] border border-gray-700/50 rounded-xl p-4 sm:p-6 ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
