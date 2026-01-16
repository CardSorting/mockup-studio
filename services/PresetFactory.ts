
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
    // STUDIO
    this.registerPreset({
      id: 'studio',
      icon: '📸',
      label: 'Clean Studio',
      description: 'Minimalist white background with soft, professional studio lighting.',
      prompt: 'Place the {subject} on a seamless white background. Soft, diffuse studio lighting from the left. Minimalist and clean aesthetic.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'marble',
      icon: '✨',
      label: 'Luxury Marble',
      description: 'Elegant white marble with reflections.',
      prompt: 'Place the {subject} on a polished white Carrara marble surface. Elegant high-key lighting with sharp reflections.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'shadow_play',
      icon: '🌗',
      label: 'Dynamic Shadows',
      description: 'Artistic strong shadows on textured surface.',
      prompt: 'Place the {subject} on a textured beige plaster surface. Strong, dynamic shadows cast by tropical palm leaves creating a bold geometric pattern across the composition. High-fashion, artistic, and unique lighting.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'desk',
      icon: '💻',
      label: 'Minimalist Desk',
      description: 'Clean workspace with modern accessories.',
      prompt: 'Place the {subject} on a clean white desk setup, next to a silver laptop and a ceramic coffee cup. Soft natural window lighting. Modern productivity vibe.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'conference',
      icon: '🏢',
      label: 'Conference Room',
      description: 'Professional corporate meeting table.',
      prompt: 'Place the {subject} on a polished mahogany conference table. Blurred background of a modern glass-walled meeting room. Professional corporate atmosphere.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'collector_felt',
      icon: '💎',
      label: 'Collector Display',
      description: 'Premium dark felt surface with spotlighting.',
      prompt: 'Place the {subject} on a dark, premium felt collector\'s surface. Soft, focused spotlighting highlights the item\'s texture and edges. Professional macro photography style.',
      category: 'Studio'
    });

    this.registerPreset({
      id: 'craft_mat',
      icon: '📏',
      label: 'Crafting Mat',
      description: 'Green self-healing mat with tools.',
      prompt: 'Place the {subject} on a green self-healing cutting mat. Nearby are an X-Acto knife and a metal ruler, implying a crafting process. Bright, functional studio lighting.',
      category: 'Studio'
    });

    // LIFESTYLE
    this.registerPreset({
      id: 'wood',
      icon: '🪵',
      label: 'Wood Table',
      description: 'Natural oak table with warm sunlight.',
      prompt: 'Place the {subject} flat on a warm, textured oak wooden table. Natural sunlight coming from a window, casting organic shadows.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'hand',
      icon: '🖐️',
      label: 'POV Hand Held',
      description: 'First-person view held by a hand.',
      prompt: 'A realistic first-person view of a hand holding the {subject} up. Shallow depth of field with a blurred natural background.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'fingertip_hold',
      icon: '🤏',
      label: 'Fingertip Grip',
      description: 'Close-up of fingertips holding the edge.',
      prompt: 'A realistic close-up shot of fingertips holding the {subject} against a blurred, neutral background. Show the thickness of the material. Natural lighting.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'cafe',
      icon: '☕',
      label: 'Cafe Vibe',
      description: 'Warm cafe setting with ambient lighting.',
      prompt: 'Place the {subject} on a wooden cafe table next to a steaming latte. Warm, cozy coffee shop lighting with a blurred background of the shop interior.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'linen',
      icon: '🛏️',
      label: 'Soft Linen',
      description: 'Cozy morning vibe on textured fabric.',
      prompt: 'Place the {subject} on soft, rumpled white linen bed sheets. Bright morning light entering from a nearby window. Cozy, clean, and intimate atmosphere.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'bookshelf',
      icon: '📚',
      label: 'Reading Nook',
      description: 'Nestled among vintage books.',
      prompt: 'Place the {subject} on a dark wood bookshelf, leaning casually against a stack of vintage hardcover books. Soft, warm light from a nearby reading lamp creates a cozy, intellectual atmosphere. A pair of reading glasses is blurred in the foreground.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'rainy',
      icon: '🌧️',
      label: 'Rainy Window',
      description: 'Cozy indoors with rain outside.',
      prompt: 'Place the {subject} on a white windowsill. The window glass behind it is covered in fresh raindrops, with a blurred, cool-toned view of the outside. Soft, diffused lighting. A cozy, safe, and introspective mood.',
      category: 'Lifestyle'
    });

    this.registerPreset({
      id: 'artist_studio',
      icon: '🎨',
      label: 'Artist Atelier',
      description: 'Creative workspace with paints and brushes.',
      prompt: 'Place the {subject} on a splatter-painted wooden worktable in an artist\'s bright studio. Surrounded by oil paint tubes, brushes in a jar, and a palette. The atmosphere is creative, authentic, and bespoke.',
      category: 'Lifestyle'
    });

    // NATURE
    this.registerPreset({
      id: 'plants',
      icon: '🌿',
      label: 'Botanical',
      description: 'Surrounded by fresh plants and nature.',
      prompt: 'Place the {subject} amongst fresh green house plants. Soft, organic feel with dappled sunlight filtering through leaves.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'beach',
      icon: '🏖️',
      label: 'Beach Scene',
      description: 'Sunny sandy beach with ocean vibes.',
      prompt: 'Place the {subject} on golden sand at the beach. Bright natural sunlight, with a blurred turquoise ocean and blue sky in the background. Summer vacation atmosphere.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'golden_hour',
      icon: '🌅',
      label: 'Golden Hour',
      description: 'Warm sunset glow in a natural field.',
      prompt: 'Place the {subject} resting gently on tall, dry grass in a meadow during golden hour. Intense, warm backlighting from the setting sun creates a magical glow and subtle lens flare. The atmosphere is dreamy, nostalgic, and deeply comforting.',
      category: 'Nature'
    });

    this.registerPreset({
      id: 'forest_moss',
      icon: '🍄',
      label: 'Enchanted Forest',
      description: 'Magical mossy floor with ethereal light.',
      prompt: 'Place the {subject} resting on a bed of vibrant green moss on the forest floor. Soft, ethereal beams of light filtering through ancient trees. Tiny ferns nearby. Magical, fairytale, and immersive atmosphere.',
      category: 'Nature'
    });

    // URBAN
    this.registerPreset({
      id: 'industrial',
      icon: '🧱',
      label: 'Industrial',
      description: 'Concrete surface with moody lighting.',
      prompt: 'Place the {subject} on a raw grey concrete surface. Moody, dramatic lighting with cool tones.',
      category: 'Urban'
    });

    this.registerPreset({
      id: 'street',
      icon: '🏙️',
      label: 'Urban Street',
      description: 'City aesthetic on concrete textures.',
      prompt: 'Place the {subject} on a weathered concrete ledge in a city environment. Natural daylight with urban architecture blurred in the background. Street style aesthetic.',
      category: 'Urban'
    });

    // VINTAGE
    this.registerPreset({
      id: 'retro',
      icon: '🎞️',
      label: 'Retro Polaroid',
      description: 'Vintage aesthetic with film grain.',
      prompt: 'Transform the presentation of the {subject} to look like a vintage snapshot on a distressed wooden surface. Warm film grain, slight vignette, and a nostalgic analog aesthetic.',
      category: 'Vintage'
    });
  }

  public registerPreset(preset: MockupPreset): void {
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