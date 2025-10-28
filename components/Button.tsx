import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`
        bg-gradient-to-br from-primary-blue to-secondary-blue text-white font-bold font-sans py-3 px-6 rounded-lg 
        shadow-md hover:shadow-lg transition-all duration-300 ease-in-out 
        transform hover:brightness-110 hover:-translate-y-1 active:translate-y-0
        flex items-center justify-center space-x-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;