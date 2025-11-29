import { MockupPreset } from '../types';

class PresetFactory {
  private static instance: PresetFactory;
  private presets: MockupPreset[] = [];

  private constructor() {
    this.initializeDefaults();
  }

  public static getInstance(): PresetFactory {
    if (!PresetFactory.instance) {
      PresetFactory.instance = new PresetFactory();
    }
    return PresetFactory.instance;
  }

  private initializeDefaults() {
    this.registerPreset({
      id: 'studio',
      icon: '📸',
      label: 'Clean Studio',
      description: 'Minimalist white background with soft, professional studio lighting.',
      prompt: 'Place the photo print on a seamless white background. Soft, diffuse studio lighting from the left. Minimalist and clean aesthetic.'
    });

    this.registerPreset({
      id: 'wood',
      icon: '🪵',
      label: 'Wood Table',
      description: 'Natural oak table with warm sunlight.',
      prompt: 'Place the photo print flat on a warm, textured oak wooden table. Natural sunlight coming from a window, casting organic shadows.'
    });

    this.registerPreset({
      id: 'hand',
      icon: '🖐️',
      label: 'Hand Held',
      description: 'Realistic POV held by a hand.',
      prompt: 'A realistic first-person view of a hand holding the photo print up. Shallow depth of field with a blurred natural background.'
    });

    this.registerPreset({
      id: 'marble',
      icon: '✨',
      label: 'Luxury Marble',
      description: 'Elegant white marble with reflections.',
      prompt: 'Place the photo print on a polished white Carrara marble surface. Elegant high-key lighting with sharp reflections.'
    });

    this.registerPreset({
      id: 'industrial',
      icon: '🧱',
      label: 'Industrial',
      description: 'Concrete surface with moody lighting.',
      prompt: 'Place the photo print on a raw grey concrete surface. Moody, dramatic lighting with cool tones.'
    });

    this.registerPreset({
      id: 'plants',
      icon: '🌿',
      label: 'Botanical',
      description: 'Surrounded by fresh plants and nature.',
      prompt: 'Place the photo print amongst fresh green house plants. Soft, organic feel with dappled sunlight filtering through leaves.'
    });

    this.registerPreset({
      id: 'retro',
      icon: '🎞️',
      label: 'Retro Polaroid',
      description: 'Vintage aesthetic with film grain.',
      prompt: 'Transform the presentation of the photo print to look like a vintage snapshot on a distressed wooden surface. Warm film grain, slight vignette, and a nostalgic analog aesthetic.'
    });

    this.registerPreset({
      id: 'desk',
      icon: '💻',
      label: 'Minimalist Desk',
      description: 'Clean workspace with modern accessories.',
      prompt: 'Place the photo print on a clean white desk setup, next to a silver laptop and a ceramic coffee cup. Soft natural window lighting. Modern productivity vibe.'
    });

    this.registerPreset({
      id: 'beach',
      icon: '🏖️',
      label: 'Beach Scene',
      description: 'Sunny sandy beach with ocean vibes.',
      prompt: 'Place the photo print on golden sand at the beach. Bright natural sunlight, with a blurred turquoise ocean and blue sky in the background. Summer vacation atmosphere.'
    });

    this.registerPreset({
      id: 'cafe',
      icon: '☕',
      label: 'Cafe Vibe',
      description: 'Warm cafe setting with ambient lighting.',
      prompt: 'Place the photo print on a wooden cafe table next to a steaming latte. Warm, cozy coffee shop lighting with a blurred background of the shop interior.'
    });

    this.registerPreset({
      id: 'linen',
      icon: '🛏️',
      label: 'Soft Linen',
      description: 'Cozy morning vibe on textured fabric.',
      prompt: 'Place the photo print on soft, rumpled white linen bed sheets. Bright morning light entering from a nearby window. Cozy, clean, and intimate atmosphere.'
    });

    this.registerPreset({
      id: 'street',
      icon: '🏙️',
      label: 'Urban Street',
      description: 'City aesthetic on concrete textures.',
      prompt: 'Place the photo print on a weathered concrete ledge in a city environment. Natural daylight with urban architecture blurred in the background. Street style aesthetic.'
    });
  }

  public registerPreset(preset: MockupPreset): void {
    // Prevent duplicate IDs
    if (!this.presets.find(p => p.id === preset.id)) {
      this.presets.push(preset);
    }
  }

  public getPresets(): MockupPreset[] {
    return [...this.presets];
  }

  public getPresetById(id: string): MockupPreset | undefined {
    return this.presets.find(p => p.id === id);
  }
}

export const presetFactory = PresetFactory.getInstance();