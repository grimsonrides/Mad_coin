
import React from 'react';

interface PolaroidFrameProps {
  imageUrl: string;
}

const PolaroidFrame: React.FC<PolaroidFrameProps> = ({ imageUrl }) => {
  return (
    <div className="polaroid-frame bg-white p-4 pb-16 rounded-sm shadow-2xl transform -rotate-3 transition-all duration-500 hover:rotate-0 hover:scale-105 hover:shadow-[0_0_25px_theme(colors.cyber-cyan)]">
      {/* This div represents the "photo" area with a dark background and a fixed aspect ratio to contain the image */}
      <div className="bg-gray-900 w-full aspect-square max-w-md border-2 border-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={imageUrl}
          alt="Transformed Portrait"
          className="w-full h-full object-contain" // Use object-contain to fit the whole image without cropping
        />
      </div>
    </div>
  );
};

export default PolaroidFrame;