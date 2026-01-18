
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const beautyItems: MockupItem[] = [
  // --- LIPS ---
  {
    id: 'lipstick_matte',
    label: 'Matte Lipstick',
    description: 'Classic matte bullet lipstick.',
    formatSpec: 'matte bullet lipstick in open tube',
    subjectNoun: 'lipstick',
    icon: <Icons.Lipstick />,
    category: 'Beauty'
  },
  {
    id: 'lipstick_satin',
    label: 'Satin Lipstick',
    description: 'Creamy satin finish lipstick.',
    formatSpec: 'creamy satin finish bullet lipstick',
    subjectNoun: 'lipstick',
    icon: <Icons.Lipstick />,
    category: 'Beauty'
  },
  {
    id: 'lip_gloss_wand',
    label: 'Lip Gloss',
    description: 'Clear tube with doe-foot applicator.',
    formatSpec: 'clear lip gloss tube with wand applicator',
    subjectNoun: 'lip gloss',
    icon: <Icons.Mascara />, // Similar shape
    category: 'Beauty'
  },
  {
    id: 'liquid_lipstick',
    label: 'Liquid Lipstick',
    description: 'Matte liquid lipstick tube.',
    formatSpec: 'frosted plastic liquid lipstick tube',
    subjectNoun: 'liquid lipstick',
    icon: <Icons.Mascara />,
    category: 'Beauty'
  },
  {
    id: 'lip_tint',
    label: 'Lip Tint',
    description: 'Small bottle lip stain.',
    formatSpec: 'small glass bottle of lip tint stain',
    subjectNoun: 'lip tint',
    icon: <Icons.NailPolish />, // Similar shape often
    category: 'Beauty'
  },
  {
    id: 'lip_balm_tube',
    label: 'Lip Balm Stick',
    description: 'Standard plastic lip balm.',
    formatSpec: 'standard plastic lip balm stick',
    subjectNoun: 'lip balm',
    icon: <Icons.Lipstick />,
    category: 'Beauty'
  },
  {
    id: 'lip_balm_jar',
    label: 'Lip Balm Pot',
    description: 'Small round lip balm jar.',
    formatSpec: 'small round jar of lip balm',
    subjectNoun: 'lip balm pot',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'lip_scrub',
    label: 'Lip Scrub',
    description: 'Sugar lip scrub jar.',
    formatSpec: 'glass jar of sugar lip scrub',
    subjectNoun: 'lip scrub',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'lip_liner',
    label: 'Lip Liner',
    description: 'Wooden lip liner pencil.',
    formatSpec: 'sharpened wooden lip liner pencil',
    subjectNoun: 'lip liner',
    icon: <Icons.Brush />, // Pencil shape
    category: 'Beauty'
  },
  {
    id: 'lip_crayon',
    label: 'Lip Crayon',
    description: 'Chunky lip crayon pencil.',
    formatSpec: 'chunky plastic lip crayon pen',
    subjectNoun: 'lip crayon',
    icon: <Icons.Lipstick />,
    category: 'Beauty'
  },

  // --- EYES ---
  {
    id: 'mascara_vol',
    label: 'Volume Mascara',
    description: 'Chunky mascara tube.',
    formatSpec: 'thick volumizing mascara tube with wand',
    subjectNoun: 'mascara',
    icon: <Icons.Mascara />,
    category: 'Beauty'
  },
  {
    id: 'mascara_len',
    label: 'Length Mascara',
    description: 'Slim mascara tube.',
    formatSpec: 'slim lengthening mascara tube',
    subjectNoun: 'mascara',
    icon: <Icons.Mascara />,
    category: 'Beauty'
  },
  {
    id: 'eyeliner_liquid',
    label: 'Liquid Liner',
    description: 'Felt tip eyeliner pen.',
    formatSpec: 'black liquid eyeliner felt tip pen',
    subjectNoun: 'eyeliner pen',
    icon: <Icons.Brush />,
    category: 'Beauty'
  },
  {
    id: 'eyeliner_pencil',
    label: 'Kohl Pencil',
    description: 'Classic eye pencil.',
    formatSpec: 'black kohl eye liner pencil',
    subjectNoun: 'eye pencil',
    icon: <Icons.Brush />,
    category: 'Beauty'
  },
  {
    id: 'gel_liner_pot',
    label: 'Gel Liner',
    description: 'Glass pot with gel liner.',
    formatSpec: 'small glass pot of black gel eyeliner',
    subjectNoun: 'gel liner',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'eyeshadow_single',
    label: 'Single Shadow',
    description: 'Individual eyeshadow compact.',
    formatSpec: 'small square single eyeshadow compact',
    subjectNoun: 'eyeshadow',
    icon: <Icons.Compact />,
    category: 'Beauty'
  },
  {
    id: 'eyeshadow_quad',
    label: 'Shadow Quad',
    description: '4-pan eyeshadow palette.',
    formatSpec: '4-pan square eyeshadow palette',
    subjectNoun: 'eyeshadow quad',
    icon: <Icons.Palette />,
    category: 'Beauty'
  },
  {
    id: 'eyeshadow_palette',
    label: 'Pro Palette',
    description: '12-pan eyeshadow palette.',
    formatSpec: 'large rectangular 12-pan eyeshadow palette',
    subjectNoun: 'eyeshadow palette',
    icon: <Icons.Palette />,
    category: 'Beauty'
  },
  {
    id: 'brow_pencil',
    label: 'Brow Pencil',
    description: 'Mechanical brow pencil.',
    formatSpec: 'mechanical eyebrow pencil with spoolie',
    subjectNoun: 'brow pencil',
    icon: <Icons.Brush />,
    category: 'Beauty'
  },
  {
    id: 'brow_gel',
    label: 'Brow Gel',
    description: 'Mini mascara style brow gel.',
    formatSpec: 'small tube of clear eyebrow gel',
    subjectNoun: 'brow gel',
    icon: <Icons.Mascara />,
    category: 'Beauty'
  },

  // --- FACE (BASE) ---
  {
    id: 'foundation_bottle',
    label: 'Liquid Foundation',
    description: 'Glass bottle with pump.',
    formatSpec: 'frosted glass liquid foundation bottle with pump',
    subjectNoun: 'foundation bottle',
    icon: <Icons.Pump />,
    category: 'Beauty'
  },
  {
    id: 'foundation_stick',
    label: 'Stick Foundation',
    description: 'Cream foundation stick.',
    formatSpec: 'cream foundation stick in twist-up tube',
    subjectNoun: 'foundation stick',
    icon: <Icons.Lipstick />, // Similar mechanism
    category: 'Beauty'
  },
  {
    id: 'cushion_compact',
    label: 'Cushion Compact',
    description: 'Round cushion foundation.',
    formatSpec: 'round cushion foundation compact open with puff',
    subjectNoun: 'cushion compact',
    icon: <Icons.Compact />,
    category: 'Beauty'
  },
  {
    id: 'concealer_wand',
    label: 'Concealer',
    description: 'Liquid concealer tube.',
    formatSpec: 'liquid concealer tube with doe-foot applicator',
    subjectNoun: 'concealer',
    icon: <Icons.Mascara />,
    category: 'Beauty'
  },
  {
    id: 'concealer_pot',
    label: 'Pot Concealer',
    description: 'Cream concealer jar.',
    formatSpec: 'small round pot of cream concealer',
    subjectNoun: 'concealer pot',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'loose_powder',
    label: 'Loose Powder',
    description: 'Sifter jar with powder.',
    formatSpec: 'large round jar of loose setting powder with puff',
    subjectNoun: 'loose powder',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'pressed_powder',
    label: 'Pressed Powder',
    description: 'Round powder compact.',
    formatSpec: 'round pressed powder compact with mirror',
    subjectNoun: 'powder compact',
    icon: <Icons.Compact />,
    category: 'Beauty'
  },
  {
    id: 'face_primer',
    label: 'Primer Tube',
    description: 'Squeeze tube primer.',
    formatSpec: 'plastic squeeze tube of face primer',
    subjectNoun: 'primer tube',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'setting_spray',
    label: 'Setting Spray',
    description: 'Spray bottle.',
    formatSpec: 'plastic spray bottle of makeup setting spray',
    subjectNoun: 'setting spray',
    icon: <Icons.Serum />, // Using spray bottle shape if avail or generic
    category: 'Beauty'
  },
  {
    id: 'bb_cream',
    label: 'BB Cream',
    description: 'Tube of BB cream.',
    formatSpec: 'soft touch tube of BB cream',
    subjectNoun: 'BB cream',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },

  // --- FACE (CHEEKS) ---
  {
    id: 'blush_powder',
    label: 'Powder Blush',
    description: 'Round blush compact.',
    formatSpec: 'round powder blush compact',
    subjectNoun: 'blush',
    icon: <Icons.Compact />,
    category: 'Beauty'
  },
  {
    id: 'blush_cream',
    label: 'Cream Blush',
    description: 'Small pot cream blush.',
    formatSpec: 'small glass pot of cream blush',
    subjectNoun: 'cream blush',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'bronzer_compact',
    label: 'Bronzer',
    description: 'Large round bronzer.',
    formatSpec: 'large round bronzer powder compact',
    subjectNoun: 'bronzer',
    icon: <Icons.Compact />,
    category: 'Beauty'
  },
  {
    id: 'highlighter_powder',
    label: 'Highlighter',
    description: 'Pressed highlighter.',
    formatSpec: 'pressed powder highlighter compact',
    subjectNoun: 'highlighter',
    icon: <Icons.Compact />,
    category: 'Beauty'
  },
  {
    id: 'highlighter_stick',
    label: 'Glow Stick',
    description: 'Cream highlighter stick.',
    formatSpec: 'cream highlighter stick tube',
    subjectNoun: 'highlighter stick',
    icon: <Icons.Lipstick />,
    category: 'Beauty'
  },
  {
    id: 'contour_stick',
    label: 'Contour Stick',
    description: 'Cream contour stick.',
    formatSpec: 'cream contour stick tube',
    subjectNoun: 'contour stick',
    icon: <Icons.Lipstick />,
    category: 'Beauty'
  },
  {
    id: 'contour_palette',
    label: 'Contour Kit',
    description: '3-pan contour palette.',
    formatSpec: 'rectangular 3-pan contour palette',
    subjectNoun: 'contour palette',
    icon: <Icons.Palette />,
    category: 'Beauty'
  },
  {
    id: 'face_palette',
    label: 'Face Palette',
    description: 'Multi-use face palette.',
    formatSpec: 'large face palette with blush bronzer and highlight',
    subjectNoun: 'face palette',
    icon: <Icons.Palette />,
    category: 'Beauty'
  },
  {
    id: 'liquid_blush',
    label: 'Liquid Blush',
    description: 'Tube with doe-foot.',
    formatSpec: 'liquid blush tube with applicator',
    subjectNoun: 'liquid blush',
    icon: <Icons.Mascara />,
    category: 'Beauty'
  },
  {
    id: 'baking_powder',
    label: 'Baking Powder',
    description: 'Loose powder tub.',
    formatSpec: 'tub of loose baking setting powder',
    subjectNoun: 'powder tub',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },

  // --- SKINCARE ---
  {
    id: 'cleanser_gel',
    label: 'Gel Cleanser',
    description: 'Pump bottle cleanser.',
    formatSpec: 'plastic pump bottle of gel face cleanser',
    subjectNoun: 'cleanser',
    icon: <Icons.Pump />,
    category: 'Beauty'
  },
  {
    id: 'cleanser_foam',
    label: 'Foam Cleanser',
    description: 'Squeeze tube cleanser.',
    formatSpec: 'squeeze tube of foam face cleanser',
    subjectNoun: 'foam cleanser',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'face_toner',
    label: 'Toner Bottle',
    description: 'Clear liquid toner bottle.',
    formatSpec: 'clear plastic bottle of face toner liquid',
    subjectNoun: 'toner',
    icon: <Icons.Serum />, // Bottle shape
    category: 'Beauty'
  },
  {
    id: 'face_essence',
    label: 'Essence',
    description: 'Glass essence bottle.',
    formatSpec: 'frosted glass essence bottle',
    subjectNoun: 'essence',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'serum_dropper',
    label: 'Serum Dropper',
    description: 'Glass dropper bottle.',
    formatSpec: 'amber glass serum bottle with dropper',
    subjectNoun: 'serum',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'ampoule',
    label: 'Ampoule',
    description: 'Small concentrated serum.',
    formatSpec: 'small glass ampoule vial',
    subjectNoun: 'ampoule',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'moisturizer_jar',
    label: 'Face Cream',
    description: 'Glass cream jar.',
    formatSpec: 'white glass face moisturizer jar',
    subjectNoun: 'face cream',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'gel_cream',
    label: 'Gel Cream',
    description: 'Translucent jar.',
    formatSpec: 'translucent jar of gel moisturizer',
    subjectNoun: 'gel cream',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'eye_cream',
    label: 'Eye Cream',
    description: 'Small tube or jar.',
    formatSpec: 'small squeeze tube of eye cream',
    subjectNoun: 'eye cream',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'face_oil',
    label: 'Face Oil',
    description: 'Glass oil bottle.',
    formatSpec: 'clear glass face oil bottle with dropper',
    subjectNoun: 'face oil',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'clay_mask',
    label: 'Clay Mask',
    description: 'Jar of clay mask.',
    formatSpec: 'jar of grey clay face mask',
    subjectNoun: 'clay mask',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'sheet_mask',
    label: 'Sheet Mask',
    description: 'Foil sachet packet.',
    formatSpec: 'foil sachet package for a sheet mask',
    subjectNoun: 'sheet mask',
    icon: <Icons.SheetMask />,
    category: 'Beauty'
  },
  {
    id: 'sleeping_mask',
    label: 'Sleep Mask',
    description: 'Overnight mask jar.',
    formatSpec: 'jar of overnight sleeping face mask',
    subjectNoun: 'sleeping mask',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'sunscreen_tube',
    label: 'Sunscreen',
    description: 'Squeeze tube SPF.',
    formatSpec: 'squeeze tube of face sunscreen',
    subjectNoun: 'sunscreen',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'face_mist',
    label: 'Face Mist',
    description: 'Spray bottle mist.',
    formatSpec: 'fine mist spray bottle for face',
    subjectNoun: 'face mist',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'micellar_water',
    label: 'Micellar Water',
    description: 'Clear plastic bottle.',
    formatSpec: 'large clear plastic bottle of micellar water',
    subjectNoun: 'micellar water',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'makeup_remover',
    label: 'Makeup Remover',
    description: 'Bi-phase liquid bottle.',
    formatSpec: 'bottle of bi-phase makeup remover liquid',
    subjectNoun: 'makeup remover',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'exfoliant_scrub',
    label: 'Face Scrub',
    description: 'Tube of scrub.',
    formatSpec: 'tube of exfoliating face scrub',
    subjectNoun: 'face scrub',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'acne_patches',
    label: 'Pimple Patches',
    description: 'Flat pouch packet.',
    formatSpec: 'flat foil pouch of acne pimple patches',
    subjectNoun: 'acne patches',
    icon: <Icons.SheetMask />,
    category: 'Beauty'
  },
  {
    id: 'lip_mask_jar',
    label: 'Lip Mask',
    description: 'Tiny jar.',
    formatSpec: 'tiny jar of overnight lip mask',
    subjectNoun: 'lip mask',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },

  // --- BODY & BATH ---
  {
    id: 'body_wash',
    label: 'Body Wash',
    description: 'Large shower gel bottle.',
    formatSpec: 'large plastic bottle of body wash shower gel',
    subjectNoun: 'body wash',
    icon: <Icons.Pump />,
    category: 'Beauty'
  },
  {
    id: 'body_lotion',
    label: 'Body Lotion',
    description: 'Pump lotion bottle.',
    formatSpec: 'pump bottle of body lotion',
    subjectNoun: 'body lotion',
    icon: <Icons.Pump />,
    category: 'Beauty'
  },
  {
    id: 'body_butter',
    label: 'Body Butter',
    description: 'Wide tub of cream.',
    formatSpec: 'wide round tub of thick body butter',
    subjectNoun: 'body butter',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'hand_cream',
    label: 'Hand Cream',
    description: 'Small metal tube.',
    formatSpec: 'small metal squeeze tube of hand cream',
    subjectNoun: 'hand cream',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'foot_cream',
    label: 'Foot Cream',
    description: 'Plastic tube.',
    formatSpec: 'plastic tube of foot repair cream',
    subjectNoun: 'foot cream',
    icon: <Icons.Tube />,
    category: 'Beauty'
  },
  {
    id: 'bath_salts',
    label: 'Bath Salts',
    description: 'Jar of salts.',
    formatSpec: 'glass jar filled with bath salts',
    subjectNoun: 'bath salts',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'bath_bomb_beauty',
    label: 'Bath Bomb',
    description: 'Round fizzy sphere.',
    formatSpec: 'colorful round bath bomb sphere',
    subjectNoun: 'bath bomb',
    icon: <Icons.SoapBar />, // Using SoapBar generic shape
    category: 'Beauty'
  },
  {
    id: 'soap_bar_beauty',
    label: 'Bar Soap',
    description: 'Rectangular soap bar.',
    formatSpec: 'rectangular bar of artisanal soap',
    subjectNoun: 'soap bar',
    icon: <Icons.SoapBar />,
    category: 'Beauty'
  },
  {
    id: 'body_scrub',
    label: 'Body Scrub',
    description: 'Tub of sugar scrub.',
    formatSpec: 'tub of sugar body scrub',
    subjectNoun: 'body scrub',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'body_oil',
    label: 'Body Oil',
    description: 'Spray oil bottle.',
    formatSpec: 'spray bottle of dry body oil',
    subjectNoun: 'body oil',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },

  // --- HAIR ---
  {
    id: 'shampoo_bottle',
    label: 'Shampoo',
    description: 'Plastic shampoo bottle.',
    formatSpec: 'plastic shampoo bottle',
    subjectNoun: 'shampoo',
    icon: <Icons.Pump />,
    category: 'Beauty'
  },
  {
    id: 'conditioner_bottle',
    label: 'Conditioner',
    description: 'Plastic conditioner bottle.',
    formatSpec: 'plastic conditioner bottle',
    subjectNoun: 'conditioner',
    icon: <Icons.Pump />,
    category: 'Beauty'
  },
  {
    id: 'hair_mask',
    label: 'Hair Mask',
    description: 'Deep conditioner tub.',
    formatSpec: 'tub of deep conditioning hair mask',
    subjectNoun: 'hair mask',
    icon: <Icons.Jar />,
    category: 'Beauty'
  },
  {
    id: 'hair_oil',
    label: 'Hair Oil',
    description: 'Small pump oil.',
    formatSpec: 'small pump bottle of hair oil',
    subjectNoun: 'hair oil',
    icon: <Icons.Serum />,
    category: 'Beauty'
  },
  {
    id: 'dry_shampoo',
    label: 'Dry Shampoo',
    description: 'Aerosol can.',
    formatSpec: 'aerosol can of dry shampoo',
    subjectNoun: 'dry shampoo',
    icon: <Icons.Serum />, // Use generic bottle
    category: 'Beauty'
  },

  // --- OTHER ---
  {
    id: 'nail_polish',
    label: 'Nail Polish',
    description: 'Glass polish bottle.',
    formatSpec: 'glass nail polish bottle with brush cap',
    subjectNoun: 'nail polish',
    icon: <Icons.NailPolish />,
    category: 'Beauty'
  },
  {
    id: 'perfume_bottle_fancy',
    label: 'Perfume',
    description: 'Elegant glass perfume.',
    formatSpec: 'elegant glass perfume bottle',
    subjectNoun: 'perfume',
    icon: <Icons.Perfume />,
    category: 'Beauty'
  },
  {
    id: 'makeup_sponge',
    label: 'Makeup Sponge',
    description: 'Egg shaped sponge.',
    formatSpec: 'egg shaped makeup blending sponge',
    subjectNoun: 'makeup sponge',
    icon: <Icons.Sponge />,
    category: 'Beauty'
  },
  {
    id: 'makeup_brushes',
    label: 'Brush Set',
    description: 'Set of makeup brushes.',
    formatSpec: 'set of professional makeup brushes',
    subjectNoun: 'makeup brushes',
    icon: <Icons.Brush />,
    category: 'Beauty'
  },
  {
    id: 'jade_roller',
    label: 'Jade Roller',
    description: 'Facial roller tool.',
    formatSpec: 'jade facial roller tool',
    subjectNoun: 'jade roller',
    icon: <Icons.Roller />,
    category: 'Beauty'
  }
];
