import manifest from './manifest.json';
import { CATEGORIES } from './categories.js';

const categoryNames = Object.fromEntries(CATEGORIES.map(c => [c.id, c.name]));

export const ILLUSTRATIONS = manifest.map((m, idx) => ({
  ...m,
  number: idx + 1,
  categoryName: categoryNames[m.category] || m.category,
}));

export const TOTAL = ILLUSTRATIONS.length;

export function getIllustrationById(id) {
  return ILLUSTRATIONS.find(i => i.id === id);
}
export function getByCategory(cat) {
  if (!cat || cat === 'all') return ILLUSTRATIONS;
  return ILLUSTRATIONS.filter(i => i.category === cat);
}
