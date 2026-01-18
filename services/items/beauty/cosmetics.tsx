
import React from 'react';
import { MockupItem } from '../../../types';
import { Icons } from '../../../components/MockupIcons';

export const cosmeticItems: MockupItem[] = [
  // --- LIPS ---
  {
    id: 'lipstick_matte',
    label: 'Matte Lipstick',
    description: 'Classic matte bullet lipstick.',
    formatSpec: 'matte bullet lipstick in open tube',
    subjectNoun: 'lipstick',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'lipstick_satin',
    label: 'Satin Lipstick',
    description: 'Creamy satin finish lipstick.',
    formatSpec: 'creamy satin finish bullet lipstick',
    subjectNoun: 'lipstick',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_gloss_wand',
    label: 'Lip Gloss',
    description: 'Clear tube with doe-foot applicator.',
    formatSpec: 'clear lip gloss tube with wand applicator',
    subjectNoun: 'lip gloss',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'liquid_lipstick',
    label: 'Liquid Lipstick',
    description: 'Matte liquid lipstick tube.',
    formatSpec: 'frosted plastic liquid lipstick tube',
    subjectNoun: 'liquid lipstick',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_tint',
    label: 'Lip Tint',
    description: 'Small bottle lip stain.',
    formatSpec: 'small glass bottle of lip tint stain',
    subjectNoun: 'lip tint',
    icon: <Icons.NailPolish />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_balm_tube',
    label: 'Lip Balm Stick',
    description: 'Standard plastic lip balm.',
    formatSpec: 'standard plastic lip balm stick',
    subjectNoun: 'lip balm',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_balm_jar',
    label: 'Lip Balm Pot',
    description: 'Small round lip balm jar.',
    formatSpec: 'small round jar of lip balm',
    subjectNoun: 'lip balm pot',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_scrub',
    label: 'Lip Scrub',
    description: 'Sugar lip scrub jar.',
    formatSpec: 'glass jar of sugar lip scrub',
    subjectNoun: 'lip scrub',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_liner',
    label: 'Lip Liner',
    description: 'Wooden lip liner pencil.',
    formatSpec: 'sharpened wooden lip liner pencil',
    subjectNoun: 'lip liner',
    icon: <Icons.Brush />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_crayon',
    label: 'Lip Crayon',
    description: 'Chunky lip crayon pencil.',
    formatSpec: 'chunky plastic lip crayon pen',
    subjectNoun: 'lip crayon',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'gloss_squeeze',
    label: 'Squeeze Gloss',
    description: 'Slanted tip gloss tube.',
    formatSpec: 'plastic squeeze lip gloss tube with slanted tip',
    subjectNoun: 'lip gloss',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_mask_sheet',
    label: 'Lip Sheet Mask',
    description: 'Hydrogel lip patch.',
    formatSpec: 'lip-shaped hydrogel mask patch',
    subjectNoun: 'lip mask',
    icon: <Icons.SheetMask />,
    category: 'Cosmetics'
  },
  {
    id: 'lip_mask_jar',
    label: 'Lip Mask',
    description: 'Tiny jar.',
    formatSpec: 'tiny jar of overnight lip mask',
    subjectNoun: 'lip mask',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },

  // --- EYES ---
  {
    id: 'mascara_vol',
    label: 'Volume Mascara',
    description: 'Chunky mascara tube.',
    formatSpec: 'thick volumizing mascara tube with wand',
    subjectNoun: 'mascara',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'mascara_len',
    label: 'Length Mascara',
    description: 'Slim mascara tube.',
    formatSpec: 'slim lengthening mascara tube',
    subjectNoun: 'mascara',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'eyeliner_liquid',
    label: 'Liquid Liner',
    description: 'Felt tip eyeliner pen.',
    formatSpec: 'black liquid eyeliner felt tip pen',
    subjectNoun: 'eyeliner pen',
    icon: <Icons.Brush />,
    category: 'Cosmetics'
  },
  {
    id: 'eyeliner_pencil',
    label: 'Kohl Pencil',
    description: 'Classic eye pencil.',
    formatSpec: 'black kohl eye liner pencil',
    subjectNoun: 'eye pencil',
    icon: <Icons.Brush />,
    category: 'Cosmetics'
  },
  {
    id: 'gel_liner_pot',
    label: 'Gel Liner',
    description: 'Glass pot with gel liner.',
    formatSpec: 'small glass pot of black gel eyeliner',
    subjectNoun: 'gel liner',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'eyeshadow_single',
    label: 'Single Shadow',
    description: 'Individual eyeshadow compact.',
    formatSpec: 'small square single eyeshadow compact',
    subjectNoun: 'eyeshadow',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'eyeshadow_quad',
    label: 'Shadow Quad',
    description: '4-pan eyeshadow palette.',
    formatSpec: '4-pan square eyeshadow palette',
    subjectNoun: 'eyeshadow quad',
    icon: <Icons.Palette />,
    category: 'Cosmetics'
  },
  {
    id: 'eyeshadow_palette',
    label: 'Pro Palette',
    description: '12-pan eyeshadow palette.',
    formatSpec: 'large rectangular 12-pan eyeshadow palette',
    subjectNoun: 'eyeshadow palette',
    icon: <Icons.Palette />,
    category: 'Cosmetics'
  },
  {
    id: 'brow_pencil',
    label: 'Brow Pencil',
    description: 'Mechanical brow pencil.',
    formatSpec: 'mechanical eyebrow pencil with spoolie',
    subjectNoun: 'brow pencil',
    icon: <Icons.Brush />,
    category: 'Cosmetics'
  },
  {
    id: 'brow_gel',
    label: 'Brow Gel',
    description: 'Mini mascara style brow gel.',
    formatSpec: 'small tube of clear eyebrow gel',
    subjectNoun: 'brow gel',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'false_lashes',
    label: 'False Lashes',
    description: 'Box of strip lashes.',
    formatSpec: 'pair of false eyelashes in a case',
    subjectNoun: 'false lashes',
    icon: <Icons.Lashes />,
    category: 'Cosmetics'
  },
  {
    id: 'brow_pomade',
    label: 'Brow Pomade',
    description: 'Small glass dipbrow pot.',
    formatSpec: 'small glass pot of eyebrow pomade',
    subjectNoun: 'brow pomade',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },

  // --- FACE ---
  {
    id: 'foundation_bottle',
    label: 'Liquid Foundation',
    description: 'Glass bottle with pump.',
    formatSpec: 'frosted glass liquid foundation bottle with pump',
    subjectNoun: 'foundation bottle',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'foundation_stick',
    label: 'Stick Foundation',
    description: 'Cream foundation stick.',
    formatSpec: 'cream foundation stick in twist-up tube',
    subjectNoun: 'foundation stick',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'cushion_compact',
    label: 'Cushion Compact',
    description: 'Round cushion foundation.',
    formatSpec: 'round cushion foundation compact open with puff',
    subjectNoun: 'cushion compact',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'concealer_wand',
    label: 'Concealer',
    description: 'Liquid concealer tube.',
    formatSpec: 'liquid concealer tube with doe-foot applicator',
    subjectNoun: 'concealer',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'concealer_pot',
    label: 'Pot Concealer',
    description: 'Cream concealer jar.',
    formatSpec: 'small round pot of cream concealer',
    subjectNoun: 'concealer pot',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'loose_powder',
    label: 'Loose Powder',
    description: 'Sifter jar with powder.',
    formatSpec: 'large round jar of loose setting powder with puff',
    subjectNoun: 'loose powder',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'pressed_powder',
    label: 'Pressed Powder',
    description: 'Round powder compact.',
    formatSpec: 'round pressed powder compact with mirror',
    subjectNoun: 'powder compact',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'face_primer',
    label: 'Primer Tube',
    description: 'Squeeze tube primer.',
    formatSpec: 'plastic squeeze tube of face primer',
    subjectNoun: 'primer tube',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'setting_spray',
    label: 'Setting Spray',
    description: 'Spray bottle.',
    formatSpec: 'plastic spray bottle of makeup setting spray',
    subjectNoun: 'setting spray',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'bb_cream',
    label: 'BB Cream',
    description: 'Tube of BB cream.',
    formatSpec: 'soft touch tube of BB cream',
    subjectNoun: 'BB cream',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'blush_powder',
    label: 'Powder Blush',
    description: 'Round blush compact.',
    formatSpec: 'round powder blush compact',
    subjectNoun: 'blush',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'blush_cream',
    label: 'Cream Blush',
    description: 'Small pot cream blush.',
    formatSpec: 'small glass pot of cream blush',
    subjectNoun: 'cream blush',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'bronzer_compact',
    label: 'Bronzer',
    description: 'Large round bronzer.',
    formatSpec: 'large round bronzer powder compact',
    subjectNoun: 'bronzer',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'highlighter_powder',
    label: 'Highlighter',
    description: 'Pressed highlighter.',
    formatSpec: 'pressed powder highlighter compact',
    subjectNoun: 'highlighter',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'highlighter_stick',
    label: 'Glow Stick',
    description: 'Cream highlighter stick.',
    formatSpec: 'cream highlighter stick tube',
    subjectNoun: 'highlighter stick',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'contour_stick',
    label: 'Contour Stick',
    description: 'Cream contour stick.',
    formatSpec: 'cream contour stick tube',
    subjectNoun: 'contour stick',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'contour_palette',
    label: 'Contour Kit',
    description: '3-pan contour palette.',
    formatSpec: 'rectangular 3-pan contour palette',
    subjectNoun: 'contour palette',
    icon: <Icons.Palette />,
    category: 'Cosmetics'
  },
  {
    id: 'face_palette',
    label: 'Face Palette',
    description: 'Multi-use face palette.',
    formatSpec: 'large face palette with blush bronzer and highlight',
    subjectNoun: 'face palette',
    icon: <Icons.Palette />,
    category: 'Cosmetics'
  },
  {
    id: 'liquid_blush',
    label: 'Liquid Blush',
    description: 'Tube with doe-foot.',
    formatSpec: 'liquid blush tube with applicator',
    subjectNoun: 'liquid blush',
    icon: <Icons.Mascara />,
    category: 'Cosmetics'
  },
  {
    id: 'baking_powder',
    label: 'Baking Powder',
    description: 'Loose powder tub.',
    formatSpec: 'tub of loose baking setting powder',
    subjectNoun: 'powder tub',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'setting_powder_pressed',
    label: 'Setting Powder',
    description: 'Pressed setting powder.',
    formatSpec: 'pressed translucent setting powder compact',
    subjectNoun: 'setting powder',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'contour_cream',
    label: 'Cream Contour',
    description: 'Cream contour palette.',
    formatSpec: 'cream contour palette kit',
    subjectNoun: 'contour kit',
    icon: <Icons.Palette />,
    category: 'Cosmetics'
  },

  // --- SKINCARE ---
  {
    id: 'cleanser_gel',
    label: 'Gel Cleanser',
    description: 'Pump bottle cleanser.',
    formatSpec: 'plastic pump bottle of gel face cleanser',
    subjectNoun: 'cleanser',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'cleanser_foam',
    label: 'Foam Cleanser',
    description: 'Squeeze tube cleanser.',
    formatSpec: 'squeeze tube of foam face cleanser',
    subjectNoun: 'foam cleanser',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'face_toner',
    label: 'Toner Bottle',
    description: 'Clear liquid toner bottle.',
    formatSpec: 'clear plastic bottle of face toner liquid',
    subjectNoun: 'toner',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'face_essence',
    label: 'Essence',
    description: 'Glass essence bottle.',
    formatSpec: 'frosted glass essence bottle',
    subjectNoun: 'essence',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'serum_dropper',
    label: 'Serum Dropper',
    description: 'Glass dropper bottle.',
    formatSpec: 'amber glass serum bottle with dropper',
    subjectNoun: 'serum',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'ampoule',
    label: 'Ampoule',
    description: 'Small concentrated serum.',
    formatSpec: 'small glass ampoule vial',
    subjectNoun: 'ampoule',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'moisturizer_jar',
    label: 'Face Cream',
    description: 'Glass cream jar.',
    formatSpec: 'white glass face moisturizer jar',
    subjectNoun: 'face cream',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'gel_cream',
    label: 'Gel Cream',
    description: 'Translucent jar.',
    formatSpec: 'translucent jar of gel moisturizer',
    subjectNoun: 'gel cream',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'eye_cream',
    label: 'Eye Cream',
    description: 'Small tube or jar.',
    formatSpec: 'small squeeze tube of eye cream',
    subjectNoun: 'eye cream',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'face_oil',
    label: 'Face Oil',
    description: 'Glass oil bottle.',
    formatSpec: 'clear glass face oil bottle with dropper',
    subjectNoun: 'face oil',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'clay_mask',
    label: 'Clay Mask',
    description: 'Jar of clay mask.',
    formatSpec: 'jar of grey clay face mask',
    subjectNoun: 'clay mask',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'sheet_mask',
    label: 'Sheet Mask',
    description: 'Foil sachet packet.',
    formatSpec: 'foil sachet package for a sheet mask',
    subjectNoun: 'sheet mask',
    icon: <Icons.SheetMask />,
    category: 'Cosmetics'
  },
  {
    id: 'sleeping_mask',
    label: 'Sleep Mask',
    description: 'Overnight mask jar.',
    formatSpec: 'jar of overnight sleeping face mask',
    subjectNoun: 'sleeping mask',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'sunscreen_tube',
    label: 'Sunscreen',
    description: 'Squeeze tube SPF.',
    formatSpec: 'squeeze tube of face sunscreen',
    subjectNoun: 'sunscreen',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'face_mist',
    label: 'Face Mist',
    description: 'Spray bottle mist.',
    formatSpec: 'fine mist spray bottle for face',
    subjectNoun: 'face mist',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'micellar_water',
    label: 'Micellar Water',
    description: 'Clear plastic bottle.',
    formatSpec: 'large clear plastic bottle of micellar water',
    subjectNoun: 'micellar water',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'makeup_remover',
    label: 'Makeup Remover',
    description: 'Bi-phase liquid bottle.',
    formatSpec: 'bottle of bi-phase makeup remover liquid',
    subjectNoun: 'makeup remover',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'exfoliant_scrub',
    label: 'Face Scrub',
    description: 'Tube of scrub.',
    formatSpec: 'tube of exfoliating face scrub',
    subjectNoun: 'face scrub',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'acne_patches',
    label: 'Pimple Patches',
    description: 'Flat pouch packet.',
    formatSpec: 'flat foil pouch of acne pimple patches',
    subjectNoun: 'acne patches',
    icon: <Icons.SheetMask />,
    category: 'Cosmetics'
  },
  {
    id: 'frosted_dropper',
    label: 'Frosted Dropper',
    description: 'Frosted glass dropper.',
    formatSpec: 'frosted glass serum bottle with dropper',
    subjectNoun: 'dropper bottle',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'airless_pump',
    label: 'Airless Pump',
    description: 'Modern airless pump bottle.',
    formatSpec: 'sleek airless pump cosmetic bottle',
    subjectNoun: 'pump bottle',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'aluminum_jar',
    label: 'Aluminum Tin',
    description: 'Metal cosmetic tin.',
    formatSpec: 'round aluminum cosmetic tin',
    subjectNoun: 'metal tin',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'aluminum_tube',
    label: 'Aluminum Tube',
    description: 'Metal squeeze tube.',
    formatSpec: 'crinkled metal squeeze tube packaging',
    subjectNoun: 'metal tube',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'soft_touch_tube',
    label: 'Soft Tube',
    description: 'Matte soft-touch tube.',
    formatSpec: 'matte finish soft-touch plastic tube',
    subjectNoun: 'cosmetic tube',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'bamboo_jar',
    label: 'Bamboo Jar',
    description: 'Cosmetic jar with bamboo lid.',
    formatSpec: 'glass cosmetic jar with wooden bamboo lid',
    subjectNoun: 'cream jar',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },

  // --- BODY & BATH ---
  {
    id: 'body_wash',
    label: 'Body Wash',
    description: 'Large shower gel bottle.',
    formatSpec: 'large plastic bottle of body wash shower gel',
    subjectNoun: 'body wash',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'body_lotion',
    label: 'Body Lotion',
    description: 'Pump lotion bottle.',
    formatSpec: 'pump bottle of body lotion',
    subjectNoun: 'body lotion',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'body_butter',
    label: 'Body Butter',
    description: 'Wide tub of cream.',
    formatSpec: 'wide round tub of thick body butter',
    subjectNoun: 'body butter',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'hand_cream',
    label: 'Hand Cream',
    description: 'Small metal tube.',
    formatSpec: 'small metal squeeze tube of hand cream',
    subjectNoun: 'hand cream',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'foot_cream',
    label: 'Foot Cream',
    description: 'Plastic tube.',
    formatSpec: 'plastic tube of foot repair cream',
    subjectNoun: 'foot cream',
    icon: <Icons.Tube />,
    category: 'Cosmetics'
  },
  {
    id: 'bath_salts',
    label: 'Bath Salts',
    description: 'Jar of salts.',
    formatSpec: 'glass jar filled with bath salts',
    subjectNoun: 'bath salts',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'bath_bomb_beauty',
    label: 'Bath Bomb',
    description: 'Round fizzy sphere.',
    formatSpec: 'colorful round bath bomb sphere',
    subjectNoun: 'bath bomb',
    icon: <Icons.SoapBar />,
    category: 'Cosmetics'
  },
  {
    id: 'soap_bar_beauty',
    label: 'Bar Soap',
    description: 'Rectangular soap bar.',
    formatSpec: 'rectangular bar of artisanal soap',
    subjectNoun: 'soap bar',
    icon: <Icons.SoapBar />,
    category: 'Cosmetics'
  },
  {
    id: 'body_scrub',
    label: 'Body Scrub',
    description: 'Tub of sugar scrub.',
    formatSpec: 'tub of sugar body scrub',
    subjectNoun: 'body scrub',
    icon: <Icons.Jar />,
    category: 'Cosmetics'
  },
  {
    id: 'body_oil',
    label: 'Body Oil',
    description: 'Spray oil bottle.',
    formatSpec: 'spray bottle of dry body oil',
    subjectNoun: 'body oil',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'body_shimmer',
    label: 'Body Shimmer',
    description: 'Shimmer oil bottle.',
    formatSpec: 'glass bottle of body shimmer oil',
    subjectNoun: 'body shimmer',
    icon: <Icons.Serum />,
    category: 'Cosmetics'
  },
  {
    id: 'self_tanner',
    label: 'Self Tanner',
    description: 'Tanning mousse pump.',
    formatSpec: 'pump bottle of self tanning mousse',
    subjectNoun: 'tanning mousse',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'tanning_oil',
    label: 'Tanning Oil',
    description: 'Spray oil bottle.',
    formatSpec: 'spray bottle of tanning oil',
    subjectNoun: 'tanning oil',
    icon: <Icons.SprayBottle />,
    category: 'Cosmetics'
  },
  {
    id: 'after_sun',
    label: 'Aloe Gel',
    description: 'Green aloe vera gel.',
    formatSpec: 'clear bottle of green aloe vera after sun gel',
    subjectNoun: 'aloe gel',
    icon: <Icons.Pump />,
    category: 'Cosmetics'
  },
  {
    id: 'foot_mask',
    label: 'Foot Mask',
    description: 'Exfoliating foot booties.',
    formatSpec: 'package of exfoliating foot mask booties',
    subjectNoun: 'foot mask',
    icon: <Icons.SheetMask />,
    category: 'Cosmetics'
  },
  {
    id: 'hand_mask',
    label: 'Hand Mask',
    description: 'Moisturizing hand gloves.',
    formatSpec: 'package of moisturizing hand mask gloves',
    subjectNoun: 'hand mask',
    icon: <Icons.SheetMask />,
    category: 'Cosmetics'
  },
  {
    id: 'bath_tea',
    label: 'Bath Tea',
    description: 'Large herbal bath bag.',
    formatSpec: 'large herbal bath tea bag sachet',
    subjectNoun: 'bath tea',
    icon: <Icons.SheetMask />,
    category: 'Cosmetics'
  },

  // --- FRAGRANCE ---
  {
    id: 'perfume_bottle_fancy',
    label: 'Perfume',
    description: 'Elegant glass perfume.',
    formatSpec: 'elegant glass perfume bottle',
    subjectNoun: 'perfume',
    icon: <Icons.Perfume />,
    category: 'Cosmetics'
  },
  {
    id: 'solid_perfume',
    label: 'Solid Perfume',
    description: 'Metal slider tin.',
    formatSpec: 'small metal slider tin of solid perfume',
    subjectNoun: 'solid perfume',
    icon: <Icons.Compact />,
    category: 'Cosmetics'
  },
  {
    id: 'perfume_atomizer',
    label: 'Travel Atomizer',
    description: 'Refillable perfume spray.',
    formatSpec: 'small metal refillable perfume atomizer spray',
    subjectNoun: 'atomizer',
    icon: <Icons.Lipstick />,
    category: 'Cosmetics'
  },
  {
    id: 'room_spray',
    label: 'Room Spray',
    description: 'Home fragrance spray.',
    formatSpec: 'glass home fragrance room spray bottle',
    subjectNoun: 'room spray',
    icon: <Icons.SprayBottle />,
    category: 'Cosmetics'
  }
];
