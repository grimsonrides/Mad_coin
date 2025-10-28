import React from 'react';

interface SpinnerProps {
  size?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'w-24 h-24' }) => {
  // A simple check to see if we should render the compact version for buttons
  const isSmall = size.includes('w-5') || size.includes('h-5');
  const text = isSmall ? '$' : 'MADMAN';
  const fontSizeClass = isSmall ? 'text-xl' : 'text-5xl';

  return (
    <div className={`flex justify-center items-center ${size} relative`} role="status" aria-label="Loading...">
      <div className={`glitch-text font-sans tracking-widest ${fontSizeClass}`} data-text={text}>
        {text}
      </div>
    </div>
  );
};

export default Spinner;
