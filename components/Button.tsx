import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`
        bg-cyber-bg text-cyber-cyan font-bold font-sans py-3 px-6 rounded-lg 
        border border-cyber-cyan
        shadow-[0_0_8px_theme(colors.cyber-cyan)] 
        hover:bg-cyber-cyan hover:text-cyber-bg hover:shadow-[0_0_16px_theme(colors.cyber-cyan)]
        transition-all duration-300 ease-in-out 
        transform hover:-translate-y-1 active:translate-y-0
        flex items-center justify-center space-x-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-cyber-bg disabled:hover:text-cyber-cyan
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;