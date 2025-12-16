import { MockupItem } from '../types';
import { printItems } from './items/print';
import { apparelItems } from './items/apparel';
import { accessoriesItems } from './items/accessories';
import { homeItems } from './items/home';

export const MOCKUP_ITEMS: MockupItem[] = [
  ...printItems,
  ...apparelItems,
  ...accessoriesItems,
  ...homeItems
];