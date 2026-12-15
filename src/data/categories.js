import manifest from './manifest.json';

const counts = manifest.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});

export const CATEGORIES = [
  { id: 'all', name: 'All Pages', icon: '✨', count: manifest.length },
  { id: 'nature', name: 'Flowers & Nature', icon: '🌸', count: counts.nature || 0 },
  { id: 'fantasy', name: 'Fantasy & Magic', icon: '🦄', count: counts.fantasy || 0 },
  { id: 'toys', name: 'Toys & Playtime', icon: '🧸', count: counts.toys || 0 },
  { id: 'sea', name: 'Underwater World', icon: '🐠', count: counts.sea || 0 },
  { id: 'bugs', name: 'Birds & Insects', icon: '🦋', count: counts.bugs || 0 },
  { id: 'food', name: 'Food & Sweets', icon: '🧁', count: counts.food || 0 },
  { id: 'animals', name: 'Cute Animals', icon: '🐾', count: counts.animals || 0 },
  { id: 'fruits', name: 'Fruits & Vegetables', icon: '🍓', count: counts.fruits || 0 },
  { id: 'vehicles', name: 'Vehicles & Transport', icon: '🚗', count: counts.vehicles || 0 },
  { id: 'space', name: 'Space & Adventure', icon: '🚀', count: counts.space || 0 },
];
