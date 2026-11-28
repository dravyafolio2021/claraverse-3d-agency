/** Long-form service page content, keyed by service slug. */
import { AI } from './longform/ai';
import { BUILD } from './longform/build';
import { GROW } from './longform/grow';
import { INTEGRATE } from './longform/integrate';
import { MIGRATE } from './longform/migrate';
import type { Longform } from './service-longform-types';

export const SERVICE_LONGFORM: Record<string, Longform> = { ...MIGRATE, ...BUILD, ...AI, ...INTEGRATE, ...GROW };
