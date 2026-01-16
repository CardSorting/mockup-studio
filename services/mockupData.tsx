import { MockupItem } from '../types';
import { printItems } from './items/print';
import { apparelItems } from './items/apparel';
import { accessoriesItems } from './items/accessories';
import { homeItems } from './items/home';
import { packagingItems } from './items/packaging';

export const MOCKUP_ITEMS: MockupItem[] = [
  ...packagingItems,
  ...printItems,
  ...apparelItems,
  ...accessoriesItems,
  ...homeItems
];