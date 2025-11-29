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
      prompt: 'Place the photo print on a seamless white background. Soft, diffuse studio lighting from the left. Minimalist and clean aesthetic.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'wood',
      icon: '🪵',
      label: 'Wood Table',
      description: 'Natural oak table with warm sunlight.',
      prompt: 'Place the photo print flat on a warm, textured oak wooden table. Natural sunlight coming from a window, casting organic shadows.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'hand',
      icon: '🖐️',
      label: 'Hand Held',
      description: 'Realistic POV held by a hand.',
      prompt: 'A realistic first-person view of a hand holding the photo print up. Shallow depth of field with a blurred natural background.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'marble',
      icon: '✨',
      label: 'Luxury Marble',
      description: 'Elegant white marble with reflections.',
      prompt: 'Place the photo print on a polished white Carrara marble surface. Elegant high-key lighting with sharp reflections.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'industrial',
      icon: '🧱',
      label: 'Industrial',
      description: 'Concrete surface with moody lighting.',
      prompt: 'Place the photo print on a raw grey concrete surface. Moody, dramatic lighting with cool tones.',
      category: 'Urban'
    });

    this.registerPreset({
      id: 'plants',
      icon: '🌿',
      label: 'Botanical',
      description: 'Surrounded by fresh plants and nature.',
      prompt: 'Place the photo print amongst fresh green house plants. Soft, organic feel with dappled sunlight filtering through leaves.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'retro',
      icon: '🎞️',
      label: 'Retro Polaroid',
      description: 'Vintage aesthetic with film grain.',
      prompt: 'Transform the presentation of the photo print to look like a vintage snapshot on a distressed wooden surface. Warm film grain, slight vignette, and a nostalgic analog aesthetic.',
      category: 'Vintage'
    });

    this.registerPreset({
      id: 'desk',
      icon: '💻',
      label: 'Minimalist Desk',
      description: 'Clean workspace with modern accessories.',
      prompt: 'Place the photo print on a clean white desk setup, next to a silver laptop and a ceramic coffee cup. Soft natural window lighting. Modern productivity vibe.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'beach',
      icon: '🏖️',
      label: 'Beach Scene',
      description: 'Sunny sandy beach with ocean vibes.',
      prompt: 'Place the photo print on golden sand at the beach. Bright natural sunlight, with a blurred turquoise ocean and blue sky in the background. Summer vacation atmosphere.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'cafe',
      icon: '☕',
      label: 'Cafe Vibe',
      description: 'Warm cafe setting with ambient lighting.',
      prompt: 'Place the photo print on a wooden cafe table next to a steaming latte. Warm, cozy coffee shop lighting with a blurred background of the shop interior.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'linen',
      icon: '🛏️',
      label: 'Soft Linen',
      description: 'Cozy morning vibe on textured fabric.',
      prompt: 'Place the photo print on soft, rumpled white linen bed sheets. Bright morning light entering from a nearby window. Cozy, clean, and intimate atmosphere.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'street',
      icon: '🏙️',
      label: 'Urban Street',
      description: 'City aesthetic on concrete textures.',
      prompt: 'Place the photo print on a weathered concrete ledge in a city environment. Natural daylight with urban architecture blurred in the background. Street style aesthetic.',
      category: 'Urban'
    });

    this.registerPreset({
      id: 'golden_hour',
      icon: '🌅',
      label: 'Golden Hour',
      description: 'Warm sunset glow in a natural field.',
      prompt: 'Place the photo print resting gently on tall, dry grass in a meadow during golden hour. Intense, warm backlighting from the setting sun creates a magical glow and subtle lens flare. The atmosphere is dreamy, nostalgic, and deeply comforting.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'bookshelf',
      icon: '📚',
      label: 'Reading Nook',
      description: 'Nestled among vintage books.',
      prompt: 'Place the photo print on a dark wood bookshelf, leaning casually against a stack of vintage hardcover books. Soft, warm light from a nearby reading lamp creates a cozy, intellectual atmosphere. A pair of reading glasses is blurred in the foreground.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'rainy',
      icon: '🌧️',
      label: 'Rainy Window',
      description: 'Cozy indoors with rain outside.',
      prompt: 'Place the photo print on a white windowsill. The window glass behind it is covered in fresh raindrops, with a blurred, cool-toned view of the outside. Soft, diffused lighting. A cozy, safe, and introspective mood.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'artist_studio',
      icon: '🎨',
      label: 'Artist Atelier',
      description: 'Creative workspace with paints and brushes.',
      prompt: 'Place the photo print on a splatter-painted wooden worktable in an artist\'s bright studio. Surrounded by oil paint tubes, brushes in a jar, and a palette. The atmosphere is creative, authentic, and bespoke.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'forest_moss',
      icon: '🍄',
      label: 'Enchanted Forest',
      description: 'Magical mossy floor with ethereal light.',
      prompt: 'Place the photo print resting on a bed of vibrant green moss on the forest floor. Soft, ethereal beams of light filtering through ancient trees. Tiny ferns nearby. Magical, fairytale, and immersive atmosphere.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'shadow_play',
      icon: '🌗',
      label: 'Dynamic Shadows',
      description: 'Artistic strong shadows on textured surface.',
      prompt: 'Place the photo print on a textured beige plaster surface. Strong, dynamic shadows cast by tropical palm leaves creating a bold geometric pattern across the composition. High-fashion, artistic, and unique lighting.',
      category: 'Studio'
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