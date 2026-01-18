
import { MockupItem } from '../../types';
import { packagingBoxItems } from './packaging/packagingBoxes';
import { packagingBagItems } from './packaging/packagingBags';
import { packagingBottleItems } from './packaging/packagingBottles';
import { packagingMiscItems } from './packaging/packagingMisc';

export const packagingItems: MockupItem[] = [
  ...packagingBoxItems,
  ...packagingBagItems,
  ...packagingBottleItems,
  ...packagingMiscItems,
];
