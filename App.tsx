
import React, { useState, useRef, useMemo } from 'react';
import { Header } from './components/Header';
import { Button } from './components/Button';
import { Spinner } from './components/Spinner';
import { generateMockup } from './services/geminiService';
import { presetFactory } from './services/PresetFactory';
import { AppState, PresetCategory, MockupItem } from './types';

// Icons for Mockup Items
const Icons = {
  Print: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Card: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9h6M9 13h6M9 17h4" />
    </svg>
  ),
  TShirt: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a2 2 0 01-2 2h-2zM17 21a4 4 0 01-4-4V5a2 2 0 002-2h4a2 2 0 012 2v12a2 2 0 01-2 2h-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7h18M9 3v4M15 3v4" /> 
       {/* Simplified shirt shape */}
       <path d="M16 2H8C6 2 5 3 5 5v14c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V5c0-2-1-3-3-3z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 2v4" strokeWidth={1.5} />
    </svg>
  ),
  SimpleShirt: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 2H8a2 2 0 00-2 2v16a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2z" /> 
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 2l-4 4v4l4-2M16 2l4 4v4l-4-2" />
     </svg>
  ),
  Hoodie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 2H8a2 2 0 00-2 2v16a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v6m-3-3h6" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14h8" />
    </svg>
  ),
  Sweatshirt: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-3-3H7L4 7v11a2 2 0 002 2h12a2 2 0 002-2V7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4v3M16 4v3" />
     </svg>
  ),
  Tote: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9v11a2 2 0 002 2h8a2 2 0 002-2V9M6 9h12M9 9V5a3 3 0 016 0v4" />
     </svg>
  ),
  Mug: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5h10v11a3 3 0 01-3 3H9a3 3 0 01-3-3V5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" />
     </svg>
  ),
  Phone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 18h2" />
    </svg>
  ),
  Pin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
    </svg>
  ),
  Mousepad: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10a2 2 0 110-4 2 2 0 010 4z" />
    </svg>
  ),
  Playmat: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 5v14M17 5v14" />
     </svg>
  ),
  Blanket: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
  ),
  Notebook: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Candle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11v8a2 2 0 002 2h6a2 2 0 002-2v-8m-10 0V9a2 2 0 012-2h6a2 2 0 012 2v2m-10 0h10" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5V3m0 0a2 2 0 01-2-2m2 2a2 2 0 002-2" />
    </svg>
  ),
  BabyOnePiece: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C10 2 9 3 9 4v2H6a2 2 0 00-2 2v5c0 3 2 5 2 7 0 1.5 1 2 2 2h8c1 0 2-.5 2-2 0-2 2-4 2-7V8a2 2 0 00-2-2h-3V4c0-1-1-2-3-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22v-3c0-1 1-2 3-2s3 1 3 2v3" />
    </svg>
  ),
  Sticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5h-6a4 4 0 00-4 4v6a4 4 0 004 4h6a4 4 0 004-4v-6a4 4 0 00-4-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 5l-5 5" />
    </svg>
  ),
  JetTag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 21H8a2 2 0 01-2-2V5a2 2 0 012-2h8a2 2 0 012 2v14a2 2 0 01-2 2z" transform="rotate(90 12 12)" />
       <circle cx="7" cy="12" r="1.5" strokeWidth={1.5} />
    </svg>
  )
};

// Define available physical formats
const MOCKUP_ITEMS: MockupItem[] = [
  {
    id: 'print_4x6',
    label: '4x6 Print',
    description: 'Standard postcard size photo print.',
    formatSpec: '4x6 inch photo print',
    subjectNoun: 'photo print',
    icon: <Icons.Print />
  },
  {
    id: 'atc_card',
    label: 'Trade Card',
    description: '2.5 x 3.5 inch collectible card.',
    formatSpec: '2.5 x 3.5 inch Artist Trading Card (ATC)',
    subjectNoun: 'trading card',
    icon: <Icons.Card />
  },
  {
    id: 'tshirt',
    label: 'T-Shirt',
    description: 'Classic white cotton crew neck t-shirt.',
    formatSpec: 'white cotton crew neck t-shirt',
    subjectNoun: 't-shirt',
    icon: <Icons.SimpleShirt />
  },
  {
    id: 'sweatshirt',
    label: 'Sweatshirt',
    description: 'Heavyweight cotton crewneck sweatshirt.',
    formatSpec: 'heavyweight cotton crewneck sweatshirt',
    subjectNoun: 'sweatshirt',
    icon: <Icons.Sweatshirt />
  },
  {
    id: 'hoodie',
    label: 'Hoodie',
    description: 'Comfortable fleece pullover hoodie.',
    formatSpec: 'fleece pullover hoodie',
    subjectNoun: 'hoodie',
    icon: <Icons.Hoodie />
  },
  {
    id: 'baby_jumper',
    label: 'Baby Jumper',
    description: 'Soft cotton baby one-piece bodysuit.',
    formatSpec: 'white cotton baby one-piece bodysuit',
    subjectNoun: 'baby bodysuit',
    icon: <Icons.BabyOnePiece />
  },
  {
    id: 'tote',
    label: 'Tote Bag',
    description: 'Natural beige cotton canvas tote bag.',
    formatSpec: 'natural cotton canvas tote bag',
    subjectNoun: 'tote bag',
    icon: <Icons.Tote />
  },
  {
    id: 'mug',
    label: 'Mug',
    description: '11oz white ceramic coffee mug.',
    formatSpec: '11oz white ceramic coffee mug',
    subjectNoun: 'coffee mug',
    icon: <Icons.Mug />
  },
  {
    id: 'mousepad',
    label: 'Mousepad',
    description: 'Standard 9x8 inch fabric mousepad.',
    formatSpec: 'standard rectangular fabric mousepad',
    subjectNoun: 'mousepad',
    icon: <Icons.Mousepad />
  },
  {
    id: 'playmat',
    label: 'Playmat',
    description: 'Large 24x14 inch desk/game mat.',
    formatSpec: '24x14 inch desk playmat',
    subjectNoun: 'playmat',
    icon: <Icons.Playmat />
  },
  {
    id: 'blanket',
    label: 'Blanket',
    description: 'Soft plush fleece throw blanket.',
    formatSpec: 'soft plush fleece throw blanket',
    subjectNoun: 'fleece blanket',
    icon: <Icons.Blanket />
  },
  {
    id: 'sticker',
    label: 'Sticker',
    description: 'Die-cut vinyl sticker decal.',
    formatSpec: 'die-cut vinyl sticker',
    subjectNoun: 'vinyl sticker',
    icon: <Icons.Sticker />
  },
  {
    id: 'jet_tag',
    label: 'Jet Tag',
    description: 'Embroidered fabric keychain flight tag.',
    formatSpec: 'embroidered fabric flight tag keychain',
    subjectNoun: 'jet tag keychain',
    icon: <Icons.JetTag />
  },
  {
    id: 'notebook',
    label: 'Notebook',
    description: 'Spiral bound notebook.',
    formatSpec: 'spiral bound notebook',
    subjectNoun: 'notebook',
    icon: <Icons.Notebook />
  },
  {
    id: 'candle',
    label: 'Candle',
    description: 'Glass jar soy wax candle.',
    formatSpec: 'glass jar scented candle',
    subjectNoun: 'candle jar',
    icon: <Icons.Candle />
  },
  {
    id: 'phonecase',
    label: 'Case',
    description: 'Glossy hard shell smartphone case.',
    formatSpec: 'smartphone case',
    subjectNoun: 'phone case',
    icon: <Icons.Phone />
  },
  {
    id: 'pin_button',
    label: 'Pin',
    description: 'Round glossy metal pin button.',
    formatSpec: 'round glossy pinback button',
    subjectNoun: 'pin button',
    icon: <Icons.Pin />
  }
];

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Retrieve presets from the factory
  const presets = useMemo(() => presetFactory.getPresets(), []);

  // State for config
  const [selectedItemId, setSelectedItemId] = useState<string>(MOCKUP_ITEMS[0].id);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(presets[0]?.id || 'studio');
  const [activeCategory, setActiveCategory] = useState<PresetCategory | 'All'>('All');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories: (PresetCategory | 'All')[] = ['All', 'Studio', 'Lifestyle', 'Nature', 'Urban', 'Vintage'];

  const filteredPresets = useMemo(() => {
    if (activeCategory === 'All') return presets;
    return presets.filter(p => p.category === activeCategory);
  }, [presets, activeCategory]);

  const selectedItem = MOCKUP_ITEMS.find(i => i.id === selectedItemId) || MOCKUP_ITEMS[0];
  const selectedPreset = presets.find(p => p.id === selectedPresetId);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    validateAndSetFile(file);
  };

  const validateAndSetFile = (file: File | undefined) => {
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        setAppState(AppState.PREVIEW);
        setError(null);
      } else {
        setError('Please upload a valid image file (PNG, JPG, WEBP).');
      }
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const selectedPreset = presetFactory.getPresetById(selectedPresetId);
      let scenePromptTemplate = selectedPreset ? selectedPreset.prompt : '';
      const interpolatedScenePrompt = scenePromptTemplate.replace(/{subject}/g, selectedItem.subjectNoun);

      let finalInstruction = interpolatedScenePrompt;
      if (customPrompt.trim()) {
        finalInstruction += ` ${customPrompt.trim()}`;
      }

      const resultImage = await generateMockup(selectedFile, finalInstruction, { 
        quality: 'high',
        format: selectedItem.formatSpec
      });
      
      setGeneratedImageUrl(resultImage);
      setAppState(AppState.RESULT);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred while generating the mockup.');
      setAppState(AppState.PREVIEW);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedImageUrl(null);
    setCustomPrompt('');
    setSelectedPresetId(presets[0]?.id || 'studio');
    setActiveCategory('All');
    setError(null);
    setIsDragging(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleTryAnother = () => {
    setAppState(AppState.PREVIEW);
    setGeneratedImageUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col">
        
        {/* Error Notification */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg relative animate-fade-in shadow-sm flex items-center gap-3" role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
            <button onClick={() => setError(null)} className="ml-auto text-red-500 hover:text-red-700">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
               </svg>
            </button>
          </div>
        )}

        {/* State: IDLE (Upload Area) */}
        {appState === AppState.IDLE && (
          <div className="flex-grow flex flex-col items-center justify-center py-12 animate-scale-in">
            <div className="text-center space-y-4 max-w-2xl mb-12">
              <h2 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Mockup Studio
              </h2>
              <p className="text-xl text-slate-500 font-light">
                Turn designs into photorealistic product shots instantly.
              </p>
            </div>

            <div 
              className={`
                relative w-full max-w-3xl aspect-[2/1] min-h-[320px] rounded-3xl border-2 border-dashed transition-all duration-300 ease-out cursor-pointer group flex flex-col items-center justify-center p-8
                ${isDragging 
                  ? 'border-indigo-500 bg-indigo-50/30 scale-[1.01]' 
                  : 'border-slate-300 bg-white hover:border-indigo-400 hover:bg-slate-50/50 hover:shadow-lg'}
              `}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
            >
              <div className="relative z-10 flex flex-col items-center space-y-6">
                <div className={`
                  w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300
                  ${isDragging ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-md'}
                `}>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-semibold text-slate-900">
                    Upload your design
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Drag and drop or click to browse
                  </p>
                </div>

                <div className="flex gap-2">
                   {['PNG', 'JPG', 'WEBP'].map(ext => (
                     <span key={ext} className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{ext}</span>
                   ))}
                </div>
              </div>
            </div>
            
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/png, image/jpeg, image/webp"
            />
          </div>
        )}

        {/* State: PREVIEW & GENERATING */}
        {(appState === AppState.PREVIEW || appState === AppState.GENERATING) && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 animate-slide-up">
            
            {/* Left Column: Image Preview */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col sticky top-24">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Source</h3>
                  <button onClick={handleReset} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                    Replace
                  </button>
                </div>
                <div className="p-6 bg-slate-50 flex items-center justify-center min-h-[300px]">
                  {previewUrl && (
                    <div className="relative shadow-xl rounded-lg overflow-hidden group">
                      <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className={`max-w-full max-h-[400px] object-contain transition-all duration-700 ${appState === AppState.GENERATING ? 'opacity-50 blur-sm' : ''}`} 
                      />
                      {appState === AppState.GENERATING && (
                        <div className="absolute inset-0 flex items-center justify-center">
                           <Spinner size="md" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Configuration */}
            <div className="lg:col-span-8 flex flex-col space-y-6">
              
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
                
                {/* 1. Item Type Selector - Compact Grid */}
                <section className="mb-10">
                    <div className="flex justify-between items-baseline mb-4">
                        <label className="text-sm font-bold text-slate-900">Product</label>
                        <span className="text-xs text-slate-500 truncate ml-4 max-w-[200px]">{selectedItem.description}</span>
                    </div>
                    
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                        {MOCKUP_ITEMS.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSelectedItemId(item.id)}
                                disabled={appState === AppState.GENERATING}
                                className={`
                                    flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 aspect-square
                                    ${selectedItemId === item.id 
                                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600 shadow-sm' 
                                        : 'border-slate-100 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}
                                `}
                                title={item.description}
                            >
                                <div className={`${selectedItemId === item.id ? 'text-indigo-600' : 'text-slate-400'} mb-2`}>
                                    {item.icon}
                                </div>
                                <span className="text-[11px] font-semibold text-center leading-tight">{item.label}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* 2. Scene Selector - Tabs + Compact Grid */}
                <section className="mb-10">
                     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
                         <label className="text-sm font-bold text-slate-900">Environment</label>
                         
                         <div className="flex space-x-1 overflow-x-auto pb-1 max-w-full no-scrollbar">
                            {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`
                                px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wide transition-colors whitespace-nowrap
                                ${activeCategory === category 
                                    ? 'bg-slate-900 text-white' 
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}
                                `}
                            >
                                {category}
                            </button>
                            ))}
                        </div>
                    </div>
                
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {filteredPresets.map((preset) => (
                        <button
                            key={preset.id}
                            onClick={() => setSelectedPresetId(preset.id)}
                            disabled={appState === AppState.GENERATING}
                            className={`
                            flex flex-col items-center p-3 rounded-xl border text-center transition-all duration-200
                            ${selectedPresetId === preset.id 
                                ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 shadow-sm' 
                                : 'border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50'}
                            `}
                        >
                            <span className="text-2xl mb-1">{preset.icon}</span>
                            <span className={`text-xs font-bold ${selectedPresetId === preset.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                            {preset.label}
                            </span>
                        </button>
                        ))}
                    </div>
                    <p className="mt-3 text-xs text-slate-500 italic">
                        {selectedPreset?.description}
                    </p>
                </section>

                {/* 3. Custom Instruction - Minimal */}
                <section className="mb-8">
                  <label htmlFor="customPrompt" className="block text-sm font-bold text-slate-900 mb-2">
                    Custom Details
                  </label>
                  <div className="relative">
                    <input
                        type="text"
                        id="customPrompt"
                        className="w-full text-sm border-b border-slate-300 bg-transparent py-2 focus:border-indigo-600 focus:outline-none transition-colors placeholder:text-slate-300"
                        placeholder="Add specific details (e.g., 'warm lighting', 'add a pencil')..."
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        disabled={appState === AppState.GENERATING}
                    />
                  </div>
                </section>

                {/* Action Button */}
                <div className="pt-4 border-t border-slate-100">
                   {appState === AppState.GENERATING ? (
                      <div className="w-full bg-slate-50 rounded-lg p-4 flex items-center justify-center space-x-3 h-12">
                        <span className="text-indigo-600 text-sm font-medium animate-pulse">Processing...</span>
                      </div>
                   ) : (
                    <Button 
                      onClick={handleGenerate} 
                      isLoading={appState === AppState.GENERATING}
                      className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-lg shadow-lg shadow-slate-200 transition-all transform active:scale-[0.98]"
                    >
                      Generate Mockup
                    </Button>
                   )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* State: RESULT */}
        {appState === AppState.RESULT && (
          <div className="max-w-6xl mx-auto mt-6 space-y-8 animate-slide-up pb-12">
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Result</h2>
                  <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 uppercase">{selectedItem.label}</span>
                      <span className="text-xs text-slate-400">+</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">{selectedPreset?.label}</span>
                  </div>
                </div>
                <div className="flex space-x-3 w-full sm:w-auto">
                  <Button variant="secondary" onClick={handleTryAnother} className="flex-1 sm:flex-none justify-center text-sm px-4 py-2">Edit Settings</Button>
                  <Button variant="outline" onClick={handleReset} className="flex-1 sm:flex-none justify-center text-sm px-4 py-2">Start Over</Button>
                </div>
             </div>

             <div className="grid grid-cols-1 gap-8">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden relative min-h-[500px] flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                {generatedImageUrl ? (
                    <img 
                    src={generatedImageUrl} 
                    alt="Generated Mockup" 
                    className="w-full h-auto max-h-[80vh] object-contain animate-reveal"
                    />
                ) : (
                    <div className="text-slate-400">Failed to load image</div>
                )}
                </div>
                
                {generatedImageUrl && (
                <div className="flex justify-center animate-fade-in delay-200">
                    <a 
                    href={generatedImageUrl} 
                    download={`mockup-${selectedItem.id}-${Date.now()}.png`}
                    className="inline-flex items-center px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                    >
                    <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Image
                    </a>
                </div>
                )}
             </div>
          </div>
        )}

      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-slate-400">
             Powered by Gemini 2.5 Flash Image
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
