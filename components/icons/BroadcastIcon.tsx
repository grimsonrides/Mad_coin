
import React from 'react';

export const BroadcastIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    {/* Central point of signal */}
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.01v-.02" />
    
    {/* Outgoing signal waves */}
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.465 8.465a5 5 0 017.07 0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 0112.728 0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.808 2.808a13 13 0 0118.384 0" />
  </svg>
);
