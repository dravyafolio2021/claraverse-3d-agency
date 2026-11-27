import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge the brand scale so `text-h2` (size) and `text-muted` (colour) don't cancel each other out.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['hero', 'h1', 'h2', 'h3', 'lead', 'eyebrow'],
      radius: ['chip', 'field', 'tile', 'card', 'panel'],
      shadow: ['card', 'float', 'glow'],
      ease: ['brand'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
