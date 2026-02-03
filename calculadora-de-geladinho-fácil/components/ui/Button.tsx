import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'normal' | 'large';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'normal', 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyle = "flex items-center justify-center font-bold rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white border-b-4 border-blue-800",
    secondary: "bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200",
    danger: "bg-red-500 hover:bg-red-600 text-white border-b-4 border-red-700",
    success: "bg-green-600 hover:bg-green-700 text-white border-b-4 border-green-800"
  };

  const sizes = {
    normal: "py-3 px-6 text-lg",
    large: "py-5 px-8 text-xl w-full"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span className="mr-3">{icon}</span>}
      {children}
    </button>
  );
};