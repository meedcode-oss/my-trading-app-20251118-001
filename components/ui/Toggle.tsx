
import React from 'react';

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  variant?: 'normal' | 'yesno';
}

export const Toggle: React.FC<ToggleProps> = ({ label, checked, onChange, variant = 'normal' }) => {
  const bgColor = checked ? 'bg-cyan-500' : 'bg-gray-600';
  const indicatorColor = variant === 'yesno' ? (checked ? 'bg-green-500' : 'bg-red-500') : bgColor;

  return (
    <label className="flex items-center justify-between cursor-pointer w-full py-3">
      <span className="text-gray-300 text-base">{label}</span>
      <div className="flex items-center space-x-3">
        {variant === 'yesno' && (
          <span className={`font-bold text-sm ${checked ? 'text-green-400' : 'text-red-400'}`}>
            {checked ? 'Yes' : 'No'}
          </span>
        )}
        <div
          className={`relative inline-block w-14 h-8 rounded-full transition-colors duration-300 ease-in-out ${indicatorColor}`}
          onClick={(e) => {
            e.preventDefault();
            onChange(!checked);
          }}
        >
          <span
            className={`absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ease-in-out ${
              checked ? 'transform translate-x-6' : ''
            }`}
          />
        </div>
      </div>
    </label>
  );
};
