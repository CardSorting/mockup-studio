
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const bakeryItems: MockupItem[] = [
  {
    id: 'macaron_box',
    label: 'Macaron Box',
    description: 'Slider box for macarons.',
    formatSpec: 'paper slider box packaging for macarons',
    subjectNoun: 'macaron box',
    icon: <Icons.MacaronBox />,
    category: 'Bakery'
  },
  {
    id: 'donut_box',
    label: 'Donut Box',
    description: 'Flat box for donuts.',
    formatSpec: 'flat paperboard donut box packaging',
    subjectNoun: 'donut box',
    icon: <Icons.DonutBox />,
    category: 'Bakery'
  },
  {
    id: 'cake_box',
    label: 'Cake Box',
    description: 'Square window cake box.',
    formatSpec: 'white square cardboard cake box with clear plastic window',
    subjectNoun: 'cake box',
    icon: <Icons.CakeBox />,
    category: 'Bakery'
  },
  {
    id: 'cupcake_wrapper',
    label: 'Cupcake Wrapper',
    description: 'Patterned cupcake liner.',
    formatSpec: 'cupcake with a patterned paper liner wrapper',
    subjectNoun: 'cupcake wrapper',
    icon: <Icons.Cupcake />,
    category: 'Bakery'
  },
  {
    id: 'bread_bag',
    label: 'Bread Bag',
    description: 'Paper bread loaf bag.',
    formatSpec: 'kraft paper bread loaf packaging bag with window',
    subjectNoun: 'bread bag',
    icon: <Icons.BreadBag />,
    category: 'Bakery'
  },
  {
    id: 'cookie_pouch',
    label: 'Cookie Pouch',
    description: 'Resealable cookie bag.',
    formatSpec: 'resealable plastic cookie packaging pouch',
    subjectNoun: 'cookie pouch',
    icon: <Icons.CoffeeBag />, 
    category: 'Bakery'
  },
  {
    id: 'pie_box',
    label: 'Pie Box',
    description: 'Window pie packaging box.',
    formatSpec: 'kraft cardboard pie box with window',
    subjectNoun: 'pie box',
    icon: <Icons.PieBox />,
    category: 'Bakery'
  },
  {
    id: 'flour_sack',
    label: 'Flour Sack',
    description: 'Paper flour/sugar sack.',
    formatSpec: 'paper flour sack packaging with crimped top',
    subjectNoun: 'flour sack',
    icon: <Icons.FlourBag />,
    category: 'Bakery'
  },
  // --- NEW ITEMS ---
  {
    id: 'croissant',
    label: 'Croissant',
    description: 'Flaky butter croissant.',
    formatSpec: 'golden flaky butter croissant pastry',
    subjectNoun: 'croissant',
    icon: <Icons.Croissant />,
    category: 'Bakery'
  },
  {
    id: 'baguette',
    label: 'Baguette',
    description: 'French baguette in paper sleeve.',
    formatSpec: 'crusty french baguette in a paper packaging sleeve',
    subjectNoun: 'baguette',
    icon: <Icons.Baguette />,
    category: 'Bakery'
  },
  {
    id: 'muffin',
    label: 'Muffin',
    description: 'Standard muffin in liner.',
    formatSpec: 'baked muffin in a paper liner wrapper',
    subjectNoun: 'muffin',
    icon: <Icons.Muffin />,
    category: 'Bakery'
  },
  {
    id: 'cinnamon_roll',
    label: 'Cinnamon Roll',
    description: 'Iced cinnamon roll.',
    formatSpec: 'fresh baked cinnamon roll with white icing glaze',
    subjectNoun: 'cinnamon roll',
    icon: <Icons.CinnamonRoll />,
    category: 'Bakery'
  },
  {
    id: 'soft_pretzel',
    label: 'Soft Pretzel',
    description: 'Salted soft baked pretzel.',
    formatSpec: 'golden brown soft baked pretzel with salt crystals',
    subjectNoun: 'soft pretzel',
    icon: <Icons.SoftPretzel />,
    category: 'Bakery'
  },
  {
    id: 'fruit_tart',
    label: 'Fruit Tart',
    description: 'Mini fruit tart pastry.',
    formatSpec: 'mini fruit tart pastry with custard and fresh berries',
    subjectNoun: 'fruit tart',
    icon: <Icons.Tart />,
    category: 'Bakery'
  },
  {
    id: 'eclair',
    label: 'Eclair',
    description: 'Chocolate topped eclair.',
    formatSpec: 'chocolate topped cream puff eclair pastry',
    subjectNoun: 'eclair',
    icon: <Icons.Eclair />,
    category: 'Bakery'
  },
  {
    id: 'cookie_stack',
    label: 'Cookie Stack',
    description: 'Stack of chocolate chip cookies.',
    formatSpec: 'stack of rustic chocolate chip cookies',
    subjectNoun: 'cookie stack',
    icon: <Icons.CookieStack />,
    category: 'Bakery'
  },
  {
    id: 'cake_slice',
    label: 'Cake Slice',
    description: 'Slice of layer cake on plate.',
    formatSpec: 'slice of frosted layer cake on a ceramic plate',
    subjectNoun: 'cake slice',
    icon: <Icons.CakeSlice />,
    category: 'Bakery'
  },
  {
    id: 'loaf_pan',
    label: 'Loaf Cake',
    description: 'Banana bread in loaf pan.',
    formatSpec: 'baked banana bread loaf in a baking pan',
    subjectNoun: 'loaf cake',
    icon: <Icons.LoafPan />,
    category: 'Bakery'
  },
  {
    id: 'pastry_box_window',
    label: 'Pastry Box',
    description: 'Rectangular window box.',
    formatSpec: 'rectangular pink pastry box with a clear acetate window',
    subjectNoun: 'pastry box',
    icon: <Icons.PastryBox />,
    category: 'Bakery'
  },
  {
    id: 'cake_pop',
    label: 'Cake Pop',
    description: 'Round cake pop on stick.',
    formatSpec: 'round frosted cake pop on a stick',
    subjectNoun: 'cake pop',
    icon: <Icons.CakePop />,
    category: 'Bakery'
  },
  {
    id: 'cannoli',
    label: 'Cannoli',
    description: 'Ricotta filled cannoli.',
    formatSpec: 'crispy ricotta filled sicilian cannoli dusted with powdered sugar',
    subjectNoun: 'cannoli',
    icon: <Icons.Cannoli />,
    category: 'Bakery'
  },
  {
    id: 'bagel',
    label: 'Bagel',
    description: 'Sesame seed bagel.',
    formatSpec: 'fresh baked sesame seed bagel',
    subjectNoun: 'bagel',
    icon: <Icons.Bagel />,
    category: 'Bakery'
  },
  {
    id: 'biscotti',
    label: 'Biscotti',
    description: 'Almond biscotti cookie.',
    formatSpec: 'crunchy almond biscotti cookie',
    subjectNoun: 'biscotti',
    icon: <Icons.Biscotti />,
    category: 'Bakery'
  },
  {
    id: 'danish',
    label: 'Fruit Danish',
    description: 'Square fruit danish pastry.',
    formatSpec: 'square puff pastry fruit danish',
    subjectNoun: 'danish pastry',
    icon: <Icons.Danish />,
    category: 'Bakery'
  },
  {
    id: 'brownie',
    label: 'Brownie',
    description: 'Fudge brownie square.',
    formatSpec: 'dense fudge brownie square with crackly top',
    subjectNoun: 'brownie',
    icon: <Icons.Brownie />,
    category: 'Bakery'
  },
  {
    id: 'cheesecake',
    label: 'Cheesecake',
    description: 'Slice of cheesecake.',
    formatSpec: 'slice of classic new york cheesecake with graham cracker crust',
    subjectNoun: 'cheesecake',
    icon: <Icons.Cheesecake />,
    category: 'Bakery'
  },
  {
    id: 'wedding_cake',
    label: 'Wedding Cake',
    description: 'Three-tier wedding cake.',
    formatSpec: 'elegant three-tier white fondant wedding cake',
    subjectNoun: 'wedding cake',
    icon: <Icons.WeddingCake />,
    category: 'Bakery'
  },
  {
    id: 'scone',
    label: 'Scone',
    description: 'Triangle baked scone.',
    formatSpec: 'triangular baked fruit scone',
    subjectNoun: 'scone',
    icon: <Icons.Scone />,
    category: 'Bakery'
  }
];
