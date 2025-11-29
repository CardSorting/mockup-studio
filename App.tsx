import React, { useState, useRef, useMemo } from 'react';
import { Header } from './components/Header';
import { Button } from './components/Button';
import { Spinner } from './components/Spinner';
import { generateMockup } from './services/geminiService';
import { presetFactory } from './services/PresetFactory';
import { AppState, PresetCategory } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  
  // Retrieve presets from the factory
  const presets = useMemo(() => presetFactory.getPresets(), []);

  // State for presets and prompts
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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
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

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setAppState(AppState.PREVIEW);
      setError(null);
    } else {
      setError('Please drop a valid image file.');
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      // Construct the full prompt from preset + custom input
      const selectedPreset = presetFactory.getPresetById(selectedPresetId);
      const presetPrompt = selectedPreset ? selectedPreset.prompt : '';
      
      let finalPrompt = presetPrompt;
      if (customPrompt.trim()) {
        finalPrompt += ` ${customPrompt.trim()}`;
      }

      // Request high quality generation
      const resultImage = await generateMockup(selectedFile, finalPrompt, { quality: 'high' });
      setGeneratedImageUrl(resultImage);
      setAppState(AppState.RESULT);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred while generating the mockup.');
      setAppState(AppState.PREVIEW); // Go back to preview so they can try again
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
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleTryAnother = () => {
    // Keep the file, just reset the result
    setAppState(AppState.PREVIEW);
    setGeneratedImageUrl(null);
    setError(null);
  };

  const selectedPreset = presets.find(p => p.id === selectedPresetId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Error Notification */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg relative animate-fade-in" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* State: IDLE (Upload Area) */}
        {appState === AppState.IDLE && (
          <div className="max-w-3xl mx-auto text-center space-y-8 mt-12 animate-scale-in">
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                Mockup Studio
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Transform your digital designs into professional, photorealistic 4x6 print mockups in seconds.
              </p>
            </div>

            <div 
              className="mt-8 flex justify-center px-6 pt-16 pb-16 border-2 border-slate-300 border-dashed rounded-2xl bg-white hover:bg-slate-50 hover:border-indigo-400 transition-all cursor-pointer group shadow-sm hover:shadow-md"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
            >
              <div className="space-y-4 text-center">
                <div className="mx-auto h-20 w-20 bg-indigo-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-lg text-slate-600">
                  <span className="font-semibold text-indigo-600 hover:text-indigo-500">Click to upload</span> or drag and drop
                </div>
                <p className="text-sm text-slate-500">
                  Supports PNG, JPG, WEBP
                </p>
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
            <div className="lg:col-span-5 flex flex-col space-y-4">
               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full min-h-[400px]">
                <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-700">Source Image</h3>
                  <button onClick={handleReset} className="text-sm text-slate-500 hover:text-red-600 transition-colors font-medium">
                    Change Image
                  </button>
                </div>
                <div className="flex-grow p-6 bg-slate-100/50 flex items-center justify-center relative">
                  {previewUrl && (
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className={`max-w-full max-h-[400px] object-contain shadow-lg rounded-lg transition-all duration-700 ${appState === AppState.GENERATING ? 'scale-95 opacity-80 blur-[2px]' : 'rotate-1 hover:rotate-0'}`} 
                    />
                  )}
                  
                  {/* Generation Loading Overlay */}
                  {appState === AppState.GENERATING && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-md flex items-center justify-center z-10 animate-fade-in transition-all duration-700">
                       <div className="bg-white p-4 rounded-2xl shadow-xl flex flex-col items-center gap-3 border border-slate-100">
                          <Spinner size="md" />
                          <span className="text-sm font-semibold text-indigo-600 animate-pulse">Designing...</span>
                       </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Configuration */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex-grow">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900">Configure Mockup</h3>
                  <p className="text-slate-500 text-sm mt-1">
                    Select a style preset or customize the setting manually.
                  </p>
                </div>

                {/* Categories Tabs */}
                <div className="mb-4">
                  <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`
                          px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300
                          ${activeCategory === category 
                            ? 'bg-indigo-600 text-white shadow-sm scale-105' 
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}
                        `}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Presets Grid */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredPresets.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => setSelectedPresetId(preset.id)}
                        disabled={appState === AppState.GENERATING}
                        className={`
                          relative flex flex-col items-start p-3 rounded-xl border-2 text-left transition-all duration-200
                          ${selectedPresetId === preset.id 
                            ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 shadow-md' 
                            : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50'}
                        `}
                      >
                        <span className="text-2xl mb-2 block transform transition-transform group-hover:scale-110">{preset.icon}</span>
                        <span className={`text-sm font-semibold block ${selectedPresetId === preset.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                          {preset.label}
                        </span>
                        <span className="text-xs text-slate-500 mt-1 leading-snug line-clamp-2">
                          {preset.description}
                        </span>
                        
                        {selectedPresetId === preset.id && (
                          <div className="absolute top-2 right-2 animate-scale-in">
                            <div className="h-2 w-2 rounded-full bg-indigo-600"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Instruction */}
                <div className="mb-8">
                  <label htmlFor="customPrompt" className="block text-sm font-medium text-slate-700 mb-2">
                    Refine Details (Optional)
                  </label>
                  <textarea
                    id="customPrompt"
                    rows={2}
                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full text-sm border-slate-300 rounded-lg p-3 transition-colors"
                    placeholder="e.g. 'Add a cup of coffee', 'Make the lighting warmer', 'Add a retro film grain'"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    disabled={appState === AppState.GENERATING}
                  />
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
                      className="w-full text-lg h-14 shadow-indigo-200 shadow-lg transform active:scale-[0.99] transition-all"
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
          <div className="max-w-6xl mx-auto mt-6 space-y-8 animate-slide-up">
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
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden relative group min-h-[400px] flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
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
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Style Preset</label>
                          <div className="mt-1 flex items-center gap-2 text-slate-900 font-medium">
                            <span>{selectedPreset?.icon}</span>
                            <span>{selectedPreset?.label}</span>
                          </div>
                        </div>

                        {customPrompt && (
                          <div>
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Custom Refinements</label>
                            <p className="mt-1 text-slate-700 text-sm italic">"{customPrompt}"</p>
                          </div>
                        )}

                        <div className="pt-4 border-t border-slate-100">
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</label>
                           <div className="mt-2 bg-slate-100 rounded-lg p-2 inline-block">
                             {previewUrl && (
                                <img src={previewUrl} alt="Source" className="h-16 w-auto object-contain rounded" />
                              )}
                           </div>
                        </div>
                      </div>
                   </div>
                   
                   <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-100">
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