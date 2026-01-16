import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const apparelItems: MockupItem[] = [
  {
    id: 'tshirt',
    label: 'T-Shirt',
    description: 'Classic white cotton crew neck t-shirt.',
    formatSpec: 'white cotton crew neck t-shirt',
    subjectNoun: 't-shirt',
    icon: <Icons.SimpleShirt />,
    category: 'Apparel'
  },
  {
    id: 'polo_shirt',
    label: 'Polo Shirt',
    description: 'Classic pique cotton polo shirt.',
    formatSpec: 'embroidered pique cotton polo shirt',
    subjectNoun: 'polo shirt',
    icon: <Icons.Polo />,
    category: 'Apparel'
  },
  {
    id: 'sweatshirt',
    label: 'Sweatshirt',
    description: 'Heavyweight cotton crewneck sweatshirt.',
    formatSpec: 'heavyweight cotton crewneck sweatshirt featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'sweatshirt',
    icon: <Icons.Sweatshirt />,
    category: 'Apparel'
  },
  {
    id: 'hoodie',
    label: 'Hoodie',
    description: 'Comfortable fleece pullover hoodie.',
    formatSpec: 'fleece pullover hoodie featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'hoodie',
    icon: <Icons.Hoodie />,
    category: 'Apparel'
  },
  {
    id: 'baby_jumper',
    label: 'Baby Jumper',
    description: 'Soft cotton baby one-piece bodysuit.',
    formatSpec: 'white cotton baby one-piece bodysuit',
    subjectNoun: 'baby bodysuit',
    icon: <Icons.BabyOnePiece />,
    category: 'Apparel'
  },
  {
    id: 'sweatpants',
    label: 'Sweatpants',
    description: 'Cotton fleece jogger sweatpants.',
    formatSpec: 'cotton fleece jogger sweatpants featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'sweatpants',
    icon: <Icons.Pants />,
    category: 'Apparel'
  },
  {
    id: 'socks',
    label: 'Socks',
    description: 'Crew length cotton socks.',
    formatSpec: 'knit cotton crew socks',
    subjectNoun: 'pair of socks',
    icon: <Icons.Socks />,
    category: 'Apparel'
  },
  {
    id: 'apron',
    label: 'Apron',
    description: 'Cotton canvas kitchen apron.',
    formatSpec: 'cotton canvas kitchen apron featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'apron',
    icon: <Icons.Apron />,
    category: 'Apparel'
  },
  {
    id: 'beanie',
    label: 'Beanie',
    description: 'Knit cuff beanie cap.',
    formatSpec: 'knit cuff beanie cap featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'beanie cap',
    icon: <Icons.Beanie />,
    category: 'Apparel'
  },
  {
    id: 'baseball_cap',
    label: 'Baseball Cap',
    description: 'Cotton twill dad hat.',
    formatSpec: 'cotton twill baseball cap "dad hat" featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'baseball cap',
    icon: <Icons.Cap />,
    category: 'Apparel'
  },
  {
    id: 'trucker_hat',
    label: 'Trucker Hat',
    description: 'Foam front mesh back trucker hat.',
    formatSpec: 'foam front mesh back trucker hat featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'trucker hat',
    icon: <Icons.TruckerHat />,
    category: 'Apparel'
  },
  {
    id: 'sports_headband',
    label: 'Headband',
    description: 'Athletic sports headband.',
    formatSpec: 'elastic athletic sports headband featuring the design as high-quality 3D raised embroidery',
    subjectNoun: 'sports headband',
    icon: <Icons.Headband />,
    category: 'Apparel'
  }
];