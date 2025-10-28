import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="loading-container">
        <h2 className="font-display text-4xl mb-4 text-center animate-pulse">Reading the Tape... Finding the Signal...</h2>
        <p className="mb-8 text-center">The machine processes. Your old self is shed.</p>
        <div className="progress-bar-container">
            <div className="progress-bar-fill"></div>
            <div className="scanline-overlay"></div>
        </div>
    </div>
  );
};

export default LoadingScreen;
