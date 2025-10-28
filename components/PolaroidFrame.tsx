
import React from 'react';

interface PolaroidFrameProps {
  imageUrl: string;
}

const PolaroidFrame: React.FC<PolaroidFrameProps> = ({ imageUrl }) => {
  return (
    <div className="bg-white p-4 pb-16 rounded-sm shadow-2xl transform -rotate-3 transition-transform duration-500 hover:rotate-0 hover:scale-105">
      <img
        src={imageUrl}
        alt="Transformed Portrait"
        className="w-full h-auto max-w-md object-cover border-2 border-gray-100"
        style={{ imageRendering: 'pixelated' }} // For a slightly retro feel
      />
    </div>
  );
};

export default PolaroidFrame;
