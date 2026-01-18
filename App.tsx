
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { Button } from './components/Button';
import { Spinner } from './components/Spinner';
import { generateMockup } from './services/geminiService';
import { bulkService } from './services/bulkService';
import { presetFactory } from './services/PresetFactory';
import { MOCKUP_ITEMS } from './services/mockupData';
import { AppState, PresetCategory, MockupCategory, BulkProgress } from './types';
import { Icons } from './components/MockupIcons';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Bulk State
  const [bulkProgress, setBulkProgress] = useState<BulkProgress | null>(null);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  // Retrieve presets from the factory
  const presets = useMemo(() => presetFactory.getPresets(), []);

  // State for config
  const [selectedItemId, setSelectedItemId] = useState<string>(MOCKUP_ITEMS[0].id);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(presets[0]?.id || 'studio');
  
  // Category States
  const [activeCategory, setActiveCategory] = useState<PresetCategory | 'All'>('All');
  const [activeProductCategory, setActiveProductCategory] = useState<MockupCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const presetCategories: (PresetCategory | 'All')[] = ['All', 'Studio', 'Lifestyle', 'Nature', 'Urban', 'Vintage'];
  const productCategories: (MockupCategory | 'All')[] = [
    'All', 
    'Adult Gifts', 'Novelty',
    'Cosmetics', 'Beauty Tools', 'Hair', 'Nails', 'Mens Care', 'Wellness',
    'FastFood', 'Vehicles', 'Electronics', 'Anime',
    'Home', 'Bedroom', 'Bathroom', 'Pets', 'Tools',
    'Bakery', 'Kitchen', 'Dining', 
    'Candy', 'Snacks', 'Drinks', 'Bottled', 'Canned', 'Freezer', 
    'Stickers', 'Boxes', 'Bags', 'Bottles', 'Packaging', 'Medical', 'Signs', 'Print', 'Apparel', 'Accessories', 'Media', 'Toys', 'Sports', 'Jewelry', 'Acrylic'
  ];

  // Icons for Categories
  const categoryIcons = {
    All: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    'Adult Gifts': <Icons.CocktailGlass />,
    Novelty: <Icons.WhoopeeCushion />,
    Cosmetics: <Icons.Lipstick />,
    'Beauty Tools': <Icons.Brush />,
    Hair: <Icons.HairBrush />,
    'Mens Care': <Icons.Razor />,
    Nails: <Icons.NailPolish />,
    Wellness: <Icons.SoapBar />,
    Beauty: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11v8a1 1 0 001 1h4a1 1 0 001-1v-8M9 11h6" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4l3 7H9l3-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4c-1 0-2 1-2 2v5h4V6c0-1-1-2-2-2z" />
      </svg>
    ),
    FastFood: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8a4 4 0 014-4h8a4 4 0 014 4v2H4V8z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14h16v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h20" />
      </svg>
    ),
    Vehicles: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14l-2.5-5h-9L5 12z" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z" />
      </svg>
    ),
    Electronics: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    Anime: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    Bathroom: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4v4" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4v4" />
      </svg>
    ),
    Bedroom: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 19a2 2 0 01-2 2H5a2 2 0 01-2-2M16 5h2a2 2 0 012 2v12a2 2 0 01-2 2m-2-16a2 2 0 00-2 2v12a2 2 0 002 2m-6 0h6v-3a1 1 0 00-1-1h-4a1 1 0 00-1 1v3zm-4 0h6v-3a1 1 0 00-1-1H7a1 1 0 00-1 1v3z" />
      </svg>
    ),
    Pets: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" opacity="0.1" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10a1 1 0 11-2 0 1 1 0 012 0zm6 0a1 1 0 11-2 0 1 1 0 012 0zm-3 4a3 3 0 00-3-3m6 3a3 3 0 01-3-3" />
      </svg>
    ),
    Tools: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    Bakery: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a3 3 0 00-3 3 3 3 0 00-3 3v2h12v-2a3 3 0 00-3-3 3 3 0 00-3-3z" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v6M12 14v6M16 14v6" />
      </svg>
    ),
    Kitchen: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16v4h12v-4" />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16c-2 0-3-2-3-4 0-4 3-8 9-8s9 4 9 8c0 2-1 4-3 4" />
      </svg>
    ),
    Dining: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
         <circle cx="12" cy="12" r="5" strokeWidth={1.5} opacity="0.3"/>
      </svg>
    ),
    Candy: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <circle cx="12" cy="8" r="5" strokeWidth={1.5} />
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13v8" />
      </svg>
    ),
    Snacks: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5l2 14h10l2-14" />
      </svg>
    ),
    Drinks: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6v12a2 1 0 002 1h6a2 1 0 002-1V6" />
      </svg>
    ),
    Bottled: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10v10a2 2 0 002 2h2a2 2 0 002-2V10l-2-7h-2l-2 7z" />
      </svg>
    ),
    Canned: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8m18 0c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2m18 0c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2" />
      </svg>
    ),
    Freezer: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    Stickers: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
      </svg>
    ),
    Packaging: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    Boxes: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    Bags: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    Bottles: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10v10a2 2 0 002 2h4a2 2 0 002-2V10" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h10" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7V4h3" />
      </svg>
    ),
    Medical: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
    Signs: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10h6" opacity="0" /> 
        <rect x="3" y="4" width="18" height="10" rx="1" strokeWidth={2} fill="none" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v6M16 14v6" />
      </svg>
    ),
    Print: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    Apparel: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 2H8C6 2 5 3 5 5v14c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V5c0-2-1-3-3-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v4" />
      </svg>
    ),
    Accessories: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    Home: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    Media: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
    Toys: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    Sports: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v20M2 12h20" opacity="0.3" />
      </svg>
    ),
    Jewelry: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    Acrylic: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    )
  };

  const filteredPresets = useMemo(() => {
    if (activeCategory === 'All') return presets;
    return presets.filter(p => p.category === activeCategory);
  }, [presets, activeCategory]);

  const filteredItems = useMemo(() => {
    let items = MOCKUP_ITEMS;
    
    // Filter by category
    if (activeProductCategory !== 'All') {
      items = items.filter(item => item.category === activeProductCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.label.toLowerCase().includes(q) || 
        item.subjectNoun.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }
    
    return items;
  }, [activeProductCategory, searchQuery]);

  // Calculate counts for badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MOCKUP_ITEMS.length };
    productCategories.forEach(cat => {
      if (cat !== 'All') {
        counts[cat] = MOCKUP_ITEMS.filter(i => i.category === cat).length;
      }
    });
    return counts;
  }, []);

  const selectedItem = MOCKUP_ITEMS.find(i => i.id === selectedItemId) || MOCKUP_ITEMS[0];
  const selectedPreset = presets.find(p => p.id === selectedPresetId);

  // Effect to clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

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
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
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

  const handleBulkGenerate = async () => {
    if (!selectedFile) return;
    setAppState(AppState.BULK_GENERATING);
    setError(null);
    setBulkProgress(null);

    try {
      const resultZip = await bulkService.generateAll(selectedFile, (progress) => {
        setBulkProgress(prev => {
          // Keep the previous preview if the new one is undefined (e.g. during a pause or error)
          // unless explicitly processing a new item
          return {
            ...progress,
            lastImagePreview: progress.lastImagePreview || prev?.lastImagePreview
          };
        });
      });

      if (resultZip) {
        setZipBlob(resultZip);
        setAppState(AppState.BULK_RESULT);
      } else {
        throw new Error("No mockups were generated successfully.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Bulk generation failed. Please try again or use single generation.");
      setAppState(AppState.PREVIEW);
    }
  };

  const handleSurpriseMe = async () => {
    if (!selectedFile) return;
    setAppState(AppState.BULK_GENERATING);
    setError(null);
    setBulkProgress(null);

    try {
      const resultZip = await bulkService.generateRandomSubset(selectedFile, 3, (progress) => {
        setBulkProgress(prev => {
          return {
            ...progress,
            lastImagePreview: progress.lastImagePreview || prev?.lastImagePreview
          };
        });
      });

      if (resultZip) {
        setZipBlob(resultZip);
        setAppState(AppState.BULK_RESULT);
      } else {
        throw new Error("No mockups were generated successfully.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Surprise generation failed. Please try again.");
      setAppState(AppState.PREVIEW);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedImageUrl(null);
    setZipBlob(null);
    setBulkProgress(null);
    setCustomPrompt('');
    setSelectedPresetId(presets[0]?.id || 'studio');
    setActiveCategory('All');
    setActiveProductCategory('All');
    setSearchQuery('');
    setError(null);
    setIsDragging(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleTryAnother = () => {
    setAppState(AppState.PREVIEW);
    setGeneratedImageUrl(null);
    setZipBlob(null);
    setBulkProgress(null);
    setError(null);
  };

  const downloadZip = () => {
    if (zipBlob) {
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mockups-bundle-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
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
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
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

        {/* State: BULK GENERATING */}
        {appState === AppState.BULK_GENERATING && bulkProgress && (
           <div className="max-w-2xl mx-auto w-full mt-12 animate-slide-up">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
                 <div className="mb-6 flex justify-center">
                    <div className="relative">
                        {/* Live Buffer Preview */}
                        {bulkProgress.lastImagePreview ? (
                            <div className="w-32 h-32 rounded-lg overflow-hidden shadow-md bg-white border border-slate-100 animate-fade-in relative">
                                <img src={bulkProgress.lastImagePreview} className="w-full h-full object-cover opacity-80" alt="Processing" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                                   <Spinner size="md" />
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 bg-indigo-50 rounded-full">
                               <Spinner size="lg" />
                            </div>
                        )}
                    </div>
                 </div>
                 <h2 className="text-2xl font-bold text-slate-900 mb-2">Generating Collection</h2>
                 <p className="text-slate-500 mb-8">Creating {bulkProgress.total} unique product mockups.</p>

                 <div className="mb-2 flex justify-between text-sm font-medium">
                    <span className="text-indigo-600">Processing: {bulkProgress.currentLabel}</span>
                    <span className="text-slate-400">{bulkProgress.current} / {bulkProgress.total}</span>
                 </div>
                 
                 <div className="w-full bg-slate-100 rounded-full h-4 mb-6 overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-4 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${(bulkProgress.current / bulkProgress.total) * 100}%` }}
                    />
                 </div>

                 <div className="grid grid-cols-6 gap-2 opacity-50">
                    {Array.from({length: 6}).map((_, i) => (
                       <div key={i} className={`h-12 rounded-lg transition-colors duration-500 ${i < (bulkProgress.current % 6) ? 'bg-indigo-200' : 'bg-slate-50'}`}></div>
                    ))}
                 </div>
              </div>
           </div>
        )}

        {/* State: BULK RESULT */}
        {appState === AppState.BULK_RESULT && (
           <div className="max-w-4xl mx-auto w-full mt-12 animate-slide-up">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-10 text-center">
                 <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                       </svg>
                    </div>
                 </div>
                 <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Collection Ready!</h2>
                 <p className="text-lg text-slate-500 mb-8">
                   Successfully generated {bulkProgress?.successCount} out of {bulkProgress?.total} mockups.
                 </p>

                 <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button 
                       onClick={downloadZip}
                       className="px-8 py-4 text-lg bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                       <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                       </svg>
                       Download Collection ZIP
                    </Button>
                    <Button 
                       variant="outline" 
                       onClick={handleReset}
                       className="px-8 py-4 text-lg"
                    >
                       Create New
                    </Button>
                 </div>
              </div>
           </div>
        )}

        {/* State: PREVIEW & GENERATING (Single) */}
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
                        className={`max-w-full max-h-[400px] object-contain transition-all duration-700 ${(appState as AppState) === AppState.GENERATING ? 'opacity-50 blur-sm' : ''}`} 
                      />
                      {(appState as AppState) === AppState.GENERATING && (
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
                
                {/* 1. Item Type Selector */}
                <section className="mb-10">
                    <div className="flex flex-col gap-6 mb-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                             <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <span className="w-1 h-6 bg-indigo-600 rounded-full"></span>
                                Select Product
                             </h2>
                             
                             {/* Search Bar */}
                             <div className="relative w-full sm:w-64 group">
                                <input 
                                  type="text" 
                                  placeholder="Search products..." 
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                                />
                                <svg className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                             </div>
                        </div>
                        
                        {/* Improved Product Category Filters */}
                        <div className="flex flex-wrap gap-2">
                            {productCategories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveProductCategory(category)}
                                className={`
                                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border
                                ${activeProductCategory === category 
                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50 hover:text-slate-900'}
                                `}
                            >
                                <span className={`${activeProductCategory === category ? 'text-indigo-200' : 'text-slate-400'}`}>
                                  {categoryIcons[category as keyof typeof categoryIcons]}
                                </span>
                                <span>{category}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${activeProductCategory === category ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                   {categoryCounts[category] || 0}
                                </span>
                            </button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
                      {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSelectedItemId(item.id)}
                                disabled={(appState as AppState) === AppState.GENERATING}
                                className={`
                                    flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 aspect-square group relative
                                    ${selectedItemId === item.id 
                                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-600 ring-offset-2 shadow-md z-10' 
                                        : 'border-slate-100 bg-white text-slate-500 hover:border-indigo-200 hover:bg-slate-50 hover:shadow-sm'}
                                `}
                                title={item.description}
                            >
                                <div className={`${selectedItemId === item.id ? 'text-indigo-600 scale-110' : 'text-slate-400 group-hover:text-indigo-500 group-hover:scale-105'} mb-2 transition-transform duration-200`}>
                                    {item.icon}
                                </div>
                                <span className="text-[11px] font-semibold text-center leading-tight line-clamp-2">{item.label}</span>
                            </button>
                        ))
                      ) : (
                        <div className="col-span-full py-12 text-center text-slate-400 flex flex-col items-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                           <svg className="w-12 h-12 mb-3 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                           </svg>
                           <p className="font-medium">No products found</p>
                           <p className="text-xs mt-1">Try adjusting your search or category filter.</p>
                        </div>
                      )}
                    </div>
                </section>

                {/* 2. Scene Selector */}
                <section className="mb-10">
                     <div className="flex flex-col gap-6 mb-6">
                         <div className="flex justify-between items-center">
                           <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                              <span className="w-1 h-6 bg-indigo-600 rounded-full"></span>
                              Select Environment
                           </h2>
                         </div>
                         
                         {/* Preset Category Filter */}
                         <div className="flex space-x-1 overflow-x-auto pb-1 max-w-full no-scrollbar">
                            {presetCategories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`
                                px-4 py-2 rounded-full text-xs uppercase font-bold tracking-wide transition-all whitespace-nowrap border
                                ${activeCategory === category 
                                    ? 'bg-slate-900 border-slate-900 text-white shadow-md' 
                                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300'}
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
                            disabled={(appState as AppState) === AppState.GENERATING}
                            className={`
                            flex flex-col items-center p-3 rounded-xl border text-center transition-all duration-200
                            ${selectedPresetId === preset.id 
                                ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600 ring-offset-1 shadow-sm' 
                                : 'border-slate-100 bg-white hover:border-indigo-200 hover:bg-slate-50 hover:shadow-sm'}
                            `}
                        >
                            <span className="text-2xl mb-1 transform transition-transform group-hover:scale-110">{preset.icon}</span>
                            <span className={`text-xs font-bold ${selectedPresetId === preset.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                            {preset.label}
                            </span>
                        </button>
                        ))}
                    </div>
                    {selectedPreset && (
                      <div className="mt-4 p-3 bg-indigo-50/50 rounded-lg border border-indigo-100 text-xs text-indigo-800 flex items-start gap-2">
                        <svg className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {selectedPreset.description}
                      </div>
                    )}
                </section>

                {/* 3. Custom Instruction - Minimal */}
                <section className="mb-8">
                  <label htmlFor="customPrompt" className="block text-sm font-bold text-slate-900 mb-2">
                    Custom Details <span className="text-slate-400 font-normal ml-1">(Optional)</span>
                  </label>
                  <div className="relative group">
                    <input
                        type="text"
                        id="customPrompt"
                        className="w-full text-sm border-b border-slate-300 bg-transparent py-2 focus:border-indigo-600 focus:outline-none transition-colors placeholder:text-slate-300 group-hover:border-slate-400"
                        placeholder="E.g., 'warm lighting', 'add a pencil next to it'..."
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        disabled={(appState as AppState) === AppState.GENERATING}
                    />
                  </div>
                </section>

                {/* Action Button */}
                <div className="pt-4 border-t border-slate-100">
                   {(appState as AppState) === AppState.GENERATING ? (
                      <div className="w-full bg-slate-50 rounded-lg p-4 flex items-center justify-center space-x-3 h-12">
                        <span className="text-indigo-600 text-sm font-medium animate-pulse">Processing...</span>
                      </div>
                   ) : (
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        onClick={handleGenerate} 
                        isLoading={(appState as AppState) === AppState.GENERATING}
                        className="flex-[2] h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-lg shadow-lg shadow-slate-200 transition-all transform active:scale-[0.98]"
                      >
                        Generate Selected
                      </Button>
                      
                      <Button 
                        onClick={handleSurpriseMe} 
                        variant="secondary"
                        isLoading={(appState as AppState) === AppState.GENERATING}
                        className="flex-1 h-12 bg-purple-100 text-purple-700 hover:bg-purple-200 border border-purple-200 rounded-lg transition-all"
                        title="Generate 3 random mockups"
                      >
                        🎲 Surprise (3)
                      </Button>
                    </div>
                   )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* State: RESULT (Single) */}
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
