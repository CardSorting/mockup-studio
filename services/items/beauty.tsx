
import { MockupItem } from '../../types';
import { cosmeticItems } from './beauty/cosmetics';
import { toolItems } from './beauty/tools';
import { hairItems } from './beauty/hair';
import { mensItems } from './beauty/mens';
import { nailItems } from './beauty/nails';
import { wellnessItems } from './beauty/wellness';

export const beautyItems: MockupItem[] = [
  ...cosmeticItems,
  ...toolItems,
  ...hairItems,
  ...mensItems,
  ...nailItems,
  ...wellnessItems
];
