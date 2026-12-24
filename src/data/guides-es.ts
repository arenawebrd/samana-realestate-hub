import type { Guide } from './guides';
import { guidesEsA } from './guides-es-a';
import { guidesEsB } from './guides-es-b';
import { guidesEsC } from './guides-es-c';

export const guidesEs: Guide[] = [...guidesEsA, ...guidesEsB, ...guidesEsC];
