const img = (name) => `/images/${name}.jpg`;

export const toys = [
  { id: 'giant-bear', name: 'Giant Cuddle Bear', category: 'Plush', image: img('giant-bear'), text: 'A big, soft bear that is taller than a toddler and made for hugs.' },
  { id: 'cream-bear', name: 'Cream Teddy', category: 'Plush', image: img('cream-bear'), text: 'A fluffy teddy with a brown ribbon, ready for story time.' },
  { id: 'sunset-bear', name: 'Sunset Bear', category: 'Plush', image: img('sunset-bear'), text: 'A shaggy peach bear that glows in the evening light.' },
  { id: 'wooden-camera', name: 'Wooden Camera', category: 'Wooden', image: img('wooden-camera'), text: 'A beech wood camera with a real lens and a cotton strap.' },
  { id: 'zoo-balance', name: 'Zoo Balance Game', category: 'Wooden', image: img('zoo-balance'), text: 'Stack the animals on the rocking base without letting them fall.' },
  { id: 'stacking-cups', name: 'Stacking Cups', category: 'Learning', image: img('stacking-cups'), text: 'Numbered and lettered cups that teach counting, stacking and shapes.' },
  { id: 'crayons', name: 'Color Pop Crayons', category: 'Art', image: img('crayons'), text: 'Seven bright crayons in a rainbow box, with stickers.' },
  { id: 'pullback-cars', name: 'Pull-back Cars', category: 'Vehicles', image: img('pullback-cars'), text: 'Five smiling cars that zoom forward when you pull them back.' },
];

export const categories = ['All', ...new Set(toys.map((t) => t.category))];

export const guides = [
  { title: 'Toys for 18 to 24 months', image: img('guide-18-24-months') },
  { title: 'Best toys by age', image: img('guide-by-age') },
];

export const heroImage = img('hero');
