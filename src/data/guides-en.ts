import type { Guide } from './guides';
import { guidesEnA } from './guides-en-a';
import { guidesEnB } from './guides-en-b';
import { guidesEnC } from './guides-en-c';

export const guidesEn: Guide[] = [...guidesEnA, ...guidesEnB, ...guidesEnC];
