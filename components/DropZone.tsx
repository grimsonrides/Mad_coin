import React, { useState, useCallback } from 'react';

interface DropZoneProps {
  onFileDrop: (file: File) => void;
}

const DropZone: React.FC<DropZoneProps> = ({ onFileDrop }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);

    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        onFileDrop(file);
      } else {
        alert('Please drop an image file (PNG, JPG, etc.).');
      }
    }
  }, [onFileDrop]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        w-full max-w-sm h-24 border-2 border-dashed rounded-lg
        flex items-center justify-center text-center
        transition-colors duration-300
        ${isDragOver ? 'border-cyber-cyan bg-cyber-cyan/10' : 'border-cyber-cyan/50'}
      `}
    >
      <p className="text-cyber-cyan/70 pointer-events-none">
        {isDragOver ? 'Release Your Vessel' : '...or cast your vessel into the machine.'}
      </p>
    </div>
  );
};

export default DropZone;