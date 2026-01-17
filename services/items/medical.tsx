import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const medicalItems: MockupItem[] = [
  {
    id: 'pill_bottle_amber',
    label: 'Pill Bottle (Amber)',
    description: 'Classic amber prescription pill bottle.',
    formatSpec: 'transparent amber plastic prescription pill bottle with white safety cap',
    subjectNoun: 'pill bottle',
    icon: <Icons.PillBottle />,
    category: 'Medical'
  },
  {
    id: 'pill_bottle_white',
    label: 'Supplement Bottle',
    description: 'White plastic supplement bottle.',
    formatSpec: 'white HDPE plastic supplement pill bottle',
    subjectNoun: 'supplement bottle',
    icon: <Icons.PillBottle />,
    category: 'Medical'
  },
  {
    id: 'blister_pack',
    label: 'Blister Pack',
    description: 'Foil and plastic pill blister pack.',
    formatSpec: 'pharmaceutical blister pack packaging',
    subjectNoun: 'blister pack',
    icon: <Icons.BlisterPack />,
    category: 'Medical'
  },
  {
    id: 'ointment_tube',
    label: 'Ointment Tube',
    description: 'Aluminum medical ointment tube.',
    formatSpec: 'aluminum medical ointment tube packaging',
    subjectNoun: 'ointment tube',
    icon: <Icons.OintmentTube />,
    category: 'Medical'
  },
  {
    id: 'first_aid_kit',
    label: 'First Aid Kit',
    description: 'Hard case first aid kit.',
    formatSpec: 'hard plastic first aid kit case',
    subjectNoun: 'first aid kit',
    icon: <Icons.FirstAidKit />,
    category: 'Medical'
  },
  {
    id: 'medical_scrubs',
    label: 'Scrubs Top',
    description: 'V-neck medical scrubs top.',
    formatSpec: 'folded medical scrubs top uniform',
    subjectNoun: 'scrubs top',
    icon: <Icons.Scrubs />,
    category: 'Medical'
  },
  {
    id: 'vaccine_vial',
    label: 'Vial',
    description: 'Glass medical vaccine vial.',
    formatSpec: 'glass medical vaccine vial with rubber stopper and metal cap',
    subjectNoun: 'medical vial',
    icon: <Icons.Vial />,
    category: 'Medical'
  },
  {
    id: 'iv_bag',
    label: 'IV Bag',
    description: 'Clear plastic IV fluid bag.',
    formatSpec: 'clear plastic IV fluid drip bag',
    subjectNoun: 'IV bag',
    icon: <Icons.IVBag />,
    category: 'Medical'
  },
  {
    id: 'syringe_box',
    label: 'Syringe Box',
    description: 'Retail box for syringes.',
    formatSpec: 'paperboard packaging box for medical syringes',
    subjectNoun: 'syringe box',
    icon: <Icons.SyringeBox />,
    category: 'Medical'
  },
  {
    id: 'bandage_box',
    label: 'Bandage Box',
    description: 'Box of adhesive bandages.',
    formatSpec: 'retail box of adhesive bandages',
    subjectNoun: 'bandage box',
    icon: <Icons.FirstAidKit />, // Reusing generic box/kit icon
    category: 'Medical'
  },
  {
    id: 'medical_mask_box',
    label: 'Mask Box',
    description: 'Box of surgical masks.',
    formatSpec: 'retail box packaging for surgical face masks',
    subjectNoun: 'mask box',
    icon: <Icons.MedicalMask />,
    category: 'Medical'
  }
];