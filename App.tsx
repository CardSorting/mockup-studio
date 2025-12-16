
import React, { useState, useRef, useMemo } from 'react';
import { Header } from './components/Header';
import { Button } from './components/Button';
import { Spinner } from './components/Spinner';
import { generateMockup } from './services/geminiService';
import { presetFactory } from './services/PresetFactory';
import { AppState, PresetCategory, MockupItem } from './types';

// Define available physical formats
const MOCKUP_ITEMS: MockupItem[] = [
  {
    id: 'print_4x6',
    label: '4x6" Photo Print',
    description: 'Standard postcard size photo print.',
    formatSpec: '4x6 inch photo print',
    subjectNoun: 'photo print'
  },
  {
    id: 'atc_card',
    label: 'Artist Trading Card',
    description: '2.5 x 3.5 inch collectible card.',
    formatSpec: '2.5 x 3.5 inch Artist Trading Card (ATC)',
    subjectNoun: 'trading card'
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
      // 1. Get Scene Template
      const selectedPreset = presetFactory.getPresetById(selectedPresetId);
      let scenePromptTemplate = selectedPreset ? selectedPreset.prompt : '';
      
      // 2. Interpolate Subject (Item Type) into the template
      // e.g. "Place the {subject} on a table" -> "Place the trading card on a table"
      const interpolatedScenePrompt = scenePromptTemplate.replace(/{subject}/g, selectedItem.subjectNoun);

      // 3. Add custom user refinements
      let finalInstruction = interpolatedScenePrompt;
      if (customPrompt.trim()) {
        finalInstruction += ` ${customPrompt.trim()}`;
      }

      // 4. Call Service with specific Format Spec
      // The service uses formatSpec for the system prompt ("mockup of a physical [formatSpec]")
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

  const selectedPreset = presets.find(p => p.id === selectedPresetId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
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
              <p className="text-xl text-slate-600">
                Transform your digital designs into professional, photorealistic print mockups in seconds.
              </p>
            </div>

            <div 
              className={`
                relative w-full max-w-3xl aspect-[2/1] min-h-[320px] rounded-3xl border-4 border-dashed transition-all duration-300 ease-out cursor-pointer group flex flex-col items-center justify-center p-8
                ${isDragging 
                  ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02] shadow-2xl shadow-indigo-200 ring-4 ring-indigo-100' 
                  : 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-slate-50/80 hover:shadow-xl shadow-sm'}
              `}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
            >
              {/* Background Decoration */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none opacity-40">
                  <div className={`absolute -top-24 -right-24 w-64 h-64 bg-indigo-100 rounded-full blur-3xl transition-transform duration-700 ${isDragging ? 'scale-150' : 'scale-100'}`}></div>
                  <div className={`absolute -bottom-24 -left-24 w-64 h-64 bg-purple-100 rounded-full blur-3xl transition-transform duration-700 ${isDragging ? 'scale-150' : 'scale-100'}`}></div>
              </div>

              <div className="relative z-10 flex flex-col items-center space-y-6">
                <div className={`
                  w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300
                  ${isDragging ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-300' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-indigo-200'}
                `}>
                  {isDragging ? (
                     <svg className="w-10 h-10 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                     </svg>
                  ) : (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                </div>
                
                <div className="text-center space-y-2">
                  <h3 className={`text-2xl font-bold transition-colors ${isDragging ? 'text-indigo-700' : 'text-slate-800'}`}>
                    {isDragging ? 'Drop your design here' : 'Upload your design'}
                  </h3>
                  <p className="text-slate-500 max-w-sm mx-auto">
                    Drag and drop your image file here, or click anywhere to browse.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wider bg-slate-100/80 px-4 py-2 rounded-full">
                   <span>PNG</span>
                   <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                   <span>JPG</span>
                   <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                   <span>WEBP</span>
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
            
            <p className="mt-8 text-sm text-slate-400">
               Optimized for high-resolution photo prints and trading cards.
            </p>
          </div>
        )}

        {/* State: PREVIEW & GENERATING */}
        {(appState === AppState.PREVIEW || appState === AppState.GENERATING) && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 animate-slide-up">
            
            {/* Left Column: Image Preview */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full min-h-[400px]">
                <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-700">Source Image</h3>
                  <button onClick={handleReset} className="text-sm text-slate-500 hover:text-red-600 transition-colors font-medium flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Change
                  </button>
                </div>
                <div className="flex-grow p-6 bg-slate-100/50 flex items-center justify-center relative group">
                  {previewUrl && (
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className={`max-w-full max-h-[400px] object-contain shadow-lg rounded-lg transition-all duration-700 ${appState === AppState.GENERATING ? 'scale-95 opacity-80 blur-[2px]' : 'rotate-1 group-hover:rotate-0'}`} 
                    />
                  )}
                  
                  {/* Generation Loading Overlay */}
                  {appState === AppState.GENERATING && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-md flex items-center justify-center z-10 animate-fade-in transition-all duration-700">
                       <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4 border border-slate-100 min-w-[200px]">
                          <Spinner size="lg" />
                          <div className="text-center">
                              <span className="block text-lg font-bold text-indigo-700 animate-pulse">Designing...</span>
                              <span className="text-xs text-slate-500">Processing with Gemini 2.5</span>
                          </div>
                       </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Configuration */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex-grow">
                <div className="mb-6 border-b border-slate-100 pb-4">
                  <h3 className="text-xl font-bold text-slate-900">Configure Mockup</h3>
                  <p className="text-slate-500 text-sm mt-1">
                    Customize your product type and environment.
                  </p>
                </div>

                {/* 1. Item Type Selector */}
                <div className="mb-8">
                    <label className="block text-sm font-bold text-slate-700 mb-3">
                        Format & Size
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {MOCKUP_ITEMS.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSelectedItemId(item.id)}
                                disabled={appState === AppState.GENERATING}
                                className={`
                                    flex items-start p-4 rounded-xl border-2 text-left transition-all
                                    ${selectedItemId === item.id 
                                        ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600' 
                                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}
                                `}
                            >
                                <div className={`mt-0.5 mr-3 flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center ${selectedItemId === item.id ? 'border-indigo-600' : 'border-slate-300'}`}>
                                    {selectedItemId === item.id && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                                </div>
                                <div>
                                    <span className={`block font-bold text-sm ${selectedItemId === item.id ? 'text-indigo-900' : 'text-slate-900'}`}>{item.label}</span>
                                    <span className="block text-xs text-slate-500 mt-1">{item.description}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. Scene Selector */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                         <label className="text-sm font-bold text-slate-700">Scene Style</label>
                         
                         {/* Categories Tabs */}
                        <div className="flex space-x-1">
                            {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`
                                px-3 py-1 rounded-full text-xs font-medium transition-colors
                                ${activeCategory === category 
                                    ? 'bg-slate-800 text-white' 
                                    : 'text-slate-500 hover:bg-slate-100'}
                                `}
                            >
                                {category}
                            </button>
                            ))}
                        </div>
                    </div>
                
                    {/* Presets Grid */}
                    <div className="overflow-y-auto max-h-[300px] pr-2 -mr-2 pb-2">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {filteredPresets.map((preset) => (
                            <button
                                key={preset.id}
                                onClick={() => setSelectedPresetId(preset.id)}
                                disabled={appState === AppState.GENERATING}
                                className={`
                                relative flex flex-col items-start p-3 rounded-xl border-2 text-left transition-all duration-200
                                ${selectedPresetId === preset.id 
                                    ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 shadow-sm' 
                                    : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'}
                                `}
                            >
                                <span className="text-2xl mb-2 block">{preset.icon}</span>
                                <span className={`text-sm font-bold block ${selectedPresetId === preset.id ? 'text-indigo-900' : 'text-slate-800'}`}>
                                {preset.label}
                                </span>
                                <span className="text-xs text-slate-500 mt-1 leading-snug line-clamp-2">
                                {preset.description}
                                </span>
                            </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 3. Custom Instruction */}
                <div className="mb-8">
                  <label htmlFor="customPrompt" className="block text-sm font-bold text-slate-700 mb-2">
                    Refine Details (Optional)
                  </label>
                  <div className="relative">
                    <textarea
                        id="customPrompt"
                        rows={2}
                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full text-sm border-slate-300 rounded-lg p-3 transition-colors bg-slate-50 focus:bg-white resize-none"
                        placeholder="e.g. 'Add a cup of coffee', 'Make the lighting warmer', 'Add a retro film grain'"
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        disabled={appState === AppState.GENERATING}
                    />
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-auto">
                   {appState === AppState.GENERATING ? (
                      <div className="w-full bg-indigo-50 rounded-xl p-4 border border-indigo-100 flex items-center justify-center space-x-3 h-14 animate-fade-in">
                        <Spinner size="sm" />
                        <span className="text-indigo-700 font-medium animate-pulse">Generating your mockup...</span>
                      </div>
                   ) : (
                    <Button 
                      onClick={handleGenerate} 
                      isLoading={appState === AppState.GENERATING}
                      className="w-full text-lg h-14 shadow-indigo-200 shadow-lg transform active:scale-[0.99] transition-all bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 border-none"
                    >
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                        Generate Mockup
                      </span>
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
                  <h2 className="text-3xl font-bold text-slate-900">Mockup Ready</h2>
                  <p className="text-slate-500">Your design has been successfully placed in the scene.</p>
                </div>
                <div className="flex space-x-3 w-full sm:w-auto">
                  <Button variant="secondary" onClick={handleTryAnother} className="flex-1 sm:flex-none justify-center">Adjust Settings</Button>
                  <Button variant="outline" onClick={handleReset} className="flex-1 sm:flex-none justify-center">New Upload</Button>
                </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Result Image (Large) */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden relative group min-h-[500px] flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                    {generatedImageUrl ? (
                      <img 
                        src={generatedImageUrl} 
                        alt="Generated Mockup" 
                        className="w-full h-auto max-h-[800px] object-contain animate-reveal"
                      />
                    ) : (
                      <div className="text-slate-400">Failed to load image</div>
                    )}
                  </div>
                  
                  {generatedImageUrl && (
                    <div className="flex justify-end animate-fade-in delay-200">
                      <a 
                        href={generatedImageUrl} 
                        download="mockup-studio-result.png"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download High Res
                      </a>
                    </div>
                  )}
                </div>

                {/* Details Side Panel */}
                <div className="lg:col-span-1 space-y-6 animate-slide-up delay-100">
                   <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                      <h3 className="text-lg font-bold text-slate-900 mb-4">Generation Details</h3>
                      
                      <div className="space-y-4">
                        <div>
                           <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Format</label>
                           <p className="mt-1 text-slate-900 font-medium">{selectedItem.label}</p>
                        </div>
                        
                        <div>
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Style Preset</label>
                          <div className="mt-1 flex items-center gap-2 text-slate-900 font-medium">
                            <span className="text-2xl">{selectedPreset?.icon}</span>
                            <span>{selectedPreset?.label}</span>
                          </div>
                        </div>

                        {customPrompt && (
                          <div>
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Custom Refinements</label>
                            <p className="mt-1 text-slate-700 text-sm italic bg-slate-50 p-2 rounded-md border border-slate-100">"{customPrompt}"</p>
                          </div>
                        )}

                        <div className="pt-4 border-t border-slate-100">
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</label>
                           <div className="mt-2 bg-slate-100 rounded-lg p-2 inline-block border border-slate-200">
                             {previewUrl && (
                                <img src={previewUrl} alt="Source" className="h-20 w-auto object-contain rounded" />
                              )}
                           </div>
                        </div>
                      </div>
                   </div>
                   
                   <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-5 border border-indigo-100 shadow-sm">
                     <h4 className="font-semibold text-indigo-900 mb-2">Want to try a different look?</h4>
                     <p className="text-sm text-indigo-700 mb-4">
                       You can keep the same image and quickly generate another variation.
                     </p>
                     <Button 
                       variant="secondary" 
                       onClick={handleTryAnother}
                       className="w-full bg-white text-indigo-600 hover:bg-indigo-50 border border-indigo-200"
                     >
                       Edit Style & Regenerate
                     </Button>
                   </div>
                </div>
             </div>
          </div>
        )}

      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Mockup Studio AI.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-400">
             <span className="w-2 h-2 rounded-full bg-green-400"></span>
             Powered by Google Gemini 2.5 Flash Image
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
