
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { AppState } from './types';
import { transformImage } from './services/geminiService';
import Button from './components/Button';
import Spinner from './components/Spinner';
import PolaroidFrame from './components/PolaroidFrame';
import { DownloadIcon } from './components/icons/DownloadIcon';
import { BroadcastIcon } from './components/icons/BroadcastIcon';
import { RedoIcon } from './components/icons/RedoIcon';
import DropZone from './components/DropZone';
import Lore from './components/Lore';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';

type View = 'main' | 'lore';

const dataURLtoFile = async (dataurl: string, filename: string): Promise<File> => {
    const res = await fetch(dataurl);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [currentView, setCurrentView] = useState<View>('main');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [originalImageData, setOriginalImageData] = useState<{ base64Data: string; mimeType: string } | null>(null);
  const [generatedImages, setGeneratedImages] = useState<{ withBanner?: string; withoutBanner?: string }>({});
  const [isBannerVisible, setIsBannerVisible] = useState<boolean>(false);
  const [isToggling, setIsToggling] = useState<boolean>(false);
  const [imageSeed, setImageSeed] = useState<number | null>(null);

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
      setOriginalImageData({ base64Data, mimeType });
      
      const newSeed = Math.floor(Math.random() * 1000000);
      setImageSeed(newSeed);

      // Default generation is without the banner
      const imageUrl = await transformImage(base64Data, mimeType, false, newSeed);

      setGeneratedImages({ withoutBanner: imageUrl });
      setGeneratedImageUrl(imageUrl);
      setIsBannerVisible(false);
      setAppState(AppState.RESULT);
    } catch (error) {
      const message = error instanceof Error ? error.message : "An unknown error occurred.";
      setErrorMessage(message);
      setAppState(AppState.ERROR);
    }
  }, []);

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      if (appState !== AppState.LANDING) return;

      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.includes('image')) {
          const file = items[i].getAsFile();
          if (file) {
            handleTransform(file);
            break;
          }
        }
      }
    };
    
    window.addEventListener('paste', handlePaste);
    
    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [appState, handleTransform]);

  const handleToggleBanner = useCallback(async () => {
    if (!originalImageData || imageSeed === null) return;

    const wantsBanner = !isBannerVisible;
    setIsToggling(true);

    try {
      // Use cached image if it exists
      if (wantsBanner && generatedImages.withBanner) {
        setGeneratedImageUrl(generatedImages.withBanner);
      } else if (!wantsBanner && generatedImages.withoutBanner) {
        setGeneratedImageUrl(generatedImages.withoutBanner);
      } else {
        // Otherwise, generate the other version
        const newImageUrl = await transformImage(
          originalImageData.base64Data,
          originalImageData.mimeType,
          wantsBanner,
          imageSeed
        );

        setGeneratedImages(prev => ({
          ...prev,
          ...(wantsBanner ? { withBanner: newImageUrl } : { withoutBanner: newImageUrl })
        }));
        setGeneratedImageUrl(newImageUrl);
      }
      setIsBannerVisible(wantsBanner);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not toggle banner.";
      alert(message); // Simple alert for toggle error
    } finally {
      setIsToggling(false);
    }
  }, [isBannerVisible, originalImageData, generatedImages, imageSeed]);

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
    setOriginalImageData(null);
    setGeneratedImages({});
    setIsBannerVisible(false);
    setImageSeed(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };
  
  const handleShare = async () => {
    if (!generatedImageUrl) return;

    const shareText = "I have gone Grey. The signal is clear. Join the #MADMANProject. $MAD";

    const fallbackShare = () => {
        const text = encodeURIComponent(shareText);
        const url = `https://twitter.com/intent/tweet?text=${text}`;
        alert("Your browser can't share images directly. A new tab is opening. Please download your portrait and attach it to the tweet.");
        window.open(url, '_blank');
    };

    try {
      const file = await dataURLtoFile(generatedImageUrl, 'madman_portrait.png');
      const shareData = {
        files: [file],
        title: 'My MADMAN Portrait',
        text: shareText,
      };
      
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        fallbackShare();
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        console.log('Share was cancelled by the user.');
      } else {
        console.error('Error during sharing:', error);
        fallbackShare();
      }
    }
  };


  const renderContent = () => {
    switch (appState) {
      case AppState.PROCESSING:
        return <LoadingScreen />;
      case AppState.RESULT:
        return (
          <div className="flex flex-col items-center">
            <h2 className="font-display text-4xl mb-4 text-center">Welcome, Initiate.</h2>
            <PolaroidFrame imageUrl={generatedImageUrl} />
            <div className="flex space-x-4 mt-8 w-full">
              <a href={generatedImageUrl} download="madman_portrait.png" className="w-1/2">
                <Button className="w-full">
                  <DownloadIcon /> Secure Your Identity
                </Button>
              </a>
              <Button onClick={handleShare} className="w-1/2">
                <BroadcastIcon /> Broadcast the Signal
              </Button>
            </div>
            <Button onClick={handleToggleBanner} disabled={isToggling} className="mt-4 w-full">
              {isToggling ? <Spinner size="w-5 h-5" /> : (isBannerVisible ? 'UNMASK' : '$MAD')}
            </Button>
            <Button onClick={handleReset} className="mt-4 w-full">
                <RedoIcon/> Re-Initiate
            </Button>
          </div>
        );
      case AppState.ERROR:
        return (
          <div className="text-center bg-red-900/50 p-6 rounded-lg shadow-md border border-red-500">
             <h2 className="font-display text-4xl text-red-400">A Glitch in the System.</h2>
             <p className="mt-4 text-light-gray">The signal was lost: {errorMessage}</p>
             <Button onClick={handleReset} className="mt-6">Try Again</Button>
          </div>
        )
      case AppState.LANDING:
      default:
        return (
          <div className="text-center text-light-gray bg-black/50 backdrop-blur-sm p-8 rounded-lg shadow-2xl">
            <div className="relative mb-8">
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 bg-black py-2 transform -rotate-6">
                  <h2 className="text-5xl font-sans font-bold text-white tracking-widest">MADMAN</h2>
              </div>
            </div>
            <h1 className="font-display text-6xl md:text-7xl pt-10">The Project Awaits.</h1>
            <p className="mt-4 text-lg">Submit your likeness. Go Grey. Join the initiated.</p>
            <div className="mt-12 flex flex-col items-center space-y-4">
              <Button onClick={triggerFileSelect} className="text-xl px-8 py-4 w-full max-w-sm">
                Begin Initiation
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg"
              />
              <DropZone onFileDrop={handleTransform} />
              <button 
                onClick={() => setCurrentView('lore')}
                className="text-cyber-cyan/70 hover:text-cyber-cyan hover:underline transition-colors duration-200 mt-4"
              >
                Read the Grey Paper
              </button>
            </div>
          </div>
        );
    }
  };

  if (currentView === 'lore') {
    return (
        <>
            <main 
                className="min-h-screen w-full flex items-center justify-center p-4 font-sans bg-cover bg-center bg-fixed text-light-gray"
                style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1543818356-513c871405a3?q=80&w=1974&auto=format&fit=crop')" }}
            >
                <Lore onBack={() => setCurrentView('main')} />
            </main>
            <Footer />
        </>
    )
  }

  return (
    <>
      <main 
        className="min-h-screen w-full flex items-center justify-center p-4 font-sans bg-cover bg-center bg-fixed text-light-gray"
        style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1543818356-513c871405a3?q=80&w=1974&auto=format&fit=crop')" }}
      >
          <div className="w-full max-w-2xl mx-auto">
              {renderContent()}
          </div>
      </main>
      <Footer />
    </>
  );
};

export default App;
