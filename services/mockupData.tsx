
import { MockupItem } from '../types';
import { printItems } from './items/print';
import { apparelItems } from './items/apparel';
import { accessoriesItems } from './items/accessories';
import { homeItems } from './items/home';
import { packagingItems } from './items/packaging';
import { corporateItems } from './items/corporate';
import { mediaItems } from './items/media';
import { toysItems } from './items/toys';
import { sportsItems } from './items/sports';
import { jewelryItems } from './items/jewelry';
import { acrylicItems } from './items/acrylic';
import { bakeryItems } from './items/bakery';
import { kitchenItems } from './items/kitchen';
import { diningItems } from './items/dining';
import { drinkItems } from './items/drinks';
import { foodItems } from './items/food';
import { snackItems } from './items/snacks';
import { medicalItems } from './items/medical';
import { signItems } from './items/signs';
import { stickerItems } from './items/stickers';
import { vehicleItems } from './items/vehicles';
import { electronicsItems } from './items/electronics';
import { animeItems } from './items/anime';
import { bathroomItems } from './items/bathroom';
import { bedroomItems } from './items/bedroom';
import { petItems } from './items/pets';
import { toolItems } from './items/tools';
import { fastfoodItems } from './items/fastfood';
import { beautyItems } from './items/beauty';
import { noveltyItems } from './items/novelty';
import { adultGiftItems } from './items/adult_gifts';

export const MOCKUP_ITEMS: MockupItem[] = [
  ...adultGiftItems,
  ...noveltyItems,
  ...beautyItems,
  ...fastfoodItems,
  ...packagingItems,
  ...printItems,
  ...apparelItems,
  ...accessoriesItems,
  ...corporateItems,
  ...homeItems,
  ...bathroomItems,
  ...bedroomItems,
  ...petItems,
  ...toolItems,
  ...mediaItems,
  ...toysItems,
  ...sportsItems,
  ...jewelryItems,
  ...acrylicItems,
  ...bakeryItems,
  ...kitchenItems,
  ...diningItems,
  ...drinkItems,
  ...foodItems,
  ...snackItems,
  ...medicalItems,
  ...signItems,
  ...stickerItems,
  ...vehicleItems,
  ...electronicsItems,
  ...animeItems
];
