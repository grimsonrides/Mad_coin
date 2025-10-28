import React, { useState, useRef, useCallback } from 'react';
import { AppState } from './types';
import { transformImage } from './services/geminiService';
import Button from './components/Button';
import Spinner from './components/Spinner';
import PolaroidFrame from './components/PolaroidFrame';
import { DownloadIcon } from './components/icons/DownloadIcon';
import { ShareIcon } from './components/icons/ShareIcon';
import { RedoIcon } from './components/icons/RedoIcon';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fileToBase64 = (file: File): Promise<{ base64Data: string; mimeType: string }> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const [header, data] = result.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1] || file.type;
        resolve({ base64Data: data, mimeType });
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleTransform = useCallback(async (file: File) => {
    setAppState(AppState.PROCESSING);
    setErrorMessage('');
    try {
      const { base64Data, mimeType } = await fileToBase64(file);
      const imageUrl = await transformImage(base64Data, mimeType);
      setGeneratedImageUrl(imageUrl);
      setAppState(AppState.RESULT);
    } catch (error) {
      const message = error instanceof Error ? error.message : "An unknown error occurred.";
      setErrorMessage(message);
      setAppState(AppState.ERROR);
    }
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleTransform(file);
    }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();
  
  const handleReset = () => {
    setAppState(AppState.LANDING);
    setGeneratedImageUrl('');
    setErrorMessage('');
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };
  
  const shareImage = async (imageUrl: string) => {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'madman_portrait.png', { type: 'image/png' });
        if (navigator.share) {
          await navigator.share({
            title: 'My MADMAN Portrait!',
            text: 'Check out my new portrait from the MADMAN Portrait Maker!',
            files: [file],
          });
        } else {
          alert("Web Share API is not supported in your browser. Try downloading the image!");
        }
      } catch (error) {
        console.error('Error sharing:', error);
        alert('Could not share image.');
      }
    };


  const renderContent = () => {
    switch (appState) {
      case AppState.PROCESSING:
        return (
          <div className="text-center text-light-gray">
            <Spinner />
            <h2 className="font-display text-4xl mt-6 animate-pulse">Unleashing the MADMAN... ⚡</h2>
            <p className="mt-2">Please wait while your portrait transforms.</p>
          </div>
        );
      case AppState.RESULT:
        return (
          <div className="flex flex-col items-center">
            <PolaroidFrame imageUrl={generatedImageUrl} />
            <div className="flex space-x-4 mt-8">
              <a href={generatedImageUrl} download="madman_portrait.png" className="w-full">
                <Button>
                  <DownloadIcon /> Download
                </Button>
              </a>
              <Button onClick={() => shareImage(generatedImageUrl)}>
                <ShareIcon /> Share
              </Button>
            </div>
            <Button onClick={handleReset} className="mt-4">
                <RedoIcon/> Create Another
            </Button>
          </div>
        );
      case AppState.ERROR:
        return (
          <div className="text-center bg-red-900/50 p-6 rounded-lg shadow-md border border-red-500">
             <h2 className="font-display text-4xl text-red-400">Oh no! Something went wrong.</h2>
             <p className="mt-4 text-light-gray">{errorMessage}</p>
             <Button onClick={handleReset} className="mt-6">Try Again</Button>
          </div>
        )
      case AppState.LANDING:
      default:
        return (
          <div className="text-center text-light-gray">
            <h1 className="font-display text-6xl md:text-7xl">Welcome to the MADMAN Portrait Maker</h1>
            <p className="mt-4 text-lg">Upload your photo and reveal your inner MADMAN.</p>
            <div className="mt-12">
              <Button onClick={triggerFileSelect} className="text-xl px-8 py-4">
                Upload Your Photo & Become a MADMAN
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <main className="bg-black min-h-screen w-full flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-2xl mx-auto">
            {renderContent()}
        </div>
    </main>
  );
};

export default App;