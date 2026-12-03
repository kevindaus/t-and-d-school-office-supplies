// SAMPLE price list — replace names, units and prices with the store's real ones.
// Prices are in Philippine pesos (PHP).

export type Category = { id: string; name: string; blurb: string; icon: IconName };
export type Product = { id: string; name: string; unit: string; price: number; category: string };
export type IconName = 'file-text' | 'pencil' | 'book' | 'palette' | 'paperclip';

export const categories: Category[] = [
  { id: 'paper', name: 'Paper & Pads', blurb: 'Bond paper, pads, and specialty sheets', icon: 'file-text' },
  { id: 'writing', name: 'Writing Tools', blurb: 'Pens, pencils, markers, and erasers', icon: 'pencil' },
  { id: 'notebooks', name: 'Notebooks & Filing', blurb: 'Notebooks, folders, and envelopes', icon: 'book' },
  { id: 'art', name: 'Art & Crafts', blurb: 'Crayons, colors, glue, and scissors', icon: 'palette' },
  { id: 'office', name: 'Office Essentials', blurb: 'Staplers, tapes, clips, and more', icon: 'paperclip' },
];

export const products: Product[] = [
  // Paper & Pads
  { id: 'bond-short', name: 'Bond Paper, Short (8.5×11) Sub 20', unit: 'ream', price: 245, category: 'paper' },
  { id: 'bond-long', name: 'Bond Paper, Long (8.5×13) Sub 20', unit: 'ream', price: 275, category: 'paper' },
  { id: 'bond-a4', name: 'Bond Paper, A4 Sub 20', unit: 'ream', price: 260, category: 'paper' },
  { id: 'yellow-pad', name: 'Yellow Pad', unit: 'pad', price: 38, category: 'paper' },
  { id: 'intermediate-pad', name: 'Intermediate Pad', unit: 'pad', price: 28, category: 'paper' },
  { id: 'index-card', name: 'Index Cards 3×5', unit: 'pack of 100', price: 45, category: 'paper' },
  { id: 'colored-paper', name: 'Colored Paper, Assorted', unit: 'pack of 50', price: 65, category: 'paper' },

  // Writing Tools
  { id: 'ballpen-black', name: 'Ballpen, Black', unit: 'pc', price: 9, category: 'writing' },
  { id: 'ballpen-blue', name: 'Ballpen, Blue', unit: 'pc', price: 9, category: 'writing' },
  { id: 'ballpen-red', name: 'Ballpen, Red', unit: 'pc', price: 9, category: 'writing' },
  { id: 'pencil-2', name: 'Pencil No. 2', unit: 'pc', price: 8, category: 'writing' },
  { id: 'eraser', name: 'Eraser', unit: 'pc', price: 10, category: 'writing' },
  { id: 'sharpener', name: 'Pencil Sharpener', unit: 'pc', price: 15, category: 'writing' },
  { id: 'highlighter', name: 'Highlighter', unit: 'pc', price: 28, category: 'writing' },
  { id: 'permanent-marker', name: 'Permanent Marker', unit: 'pc', price: 35, category: 'writing' },
  { id: 'whiteboard-marker', name: 'Whiteboard Marker', unit: 'pc', price: 38, category: 'writing' },

  // Notebooks & Filing
  { id: 'spiral-notebook', name: 'Spiral Notebook, 80 leaves', unit: 'pc', price: 45, category: 'notebooks' },
  { id: 'composition-notebook', name: 'Composition Notebook', unit: 'pc', price: 30, category: 'notebooks' },
  { id: 'folder-long', name: 'Folder, Long', unit: 'pc', price: 7, category: 'notebooks' },
  { id: 'folder-short', name: 'Folder, Short', unit: 'pc', price: 6, category: 'notebooks' },
  { id: 'brown-envelope', name: 'Brown Envelope, Long', unit: 'pc', price: 6, category: 'notebooks' },
  { id: 'expanding-envelope', name: 'Expanding Envelope', unit: 'pc', price: 30, category: 'notebooks' },
  { id: 'clear-book', name: 'Clear Book, 20 pockets', unit: 'pc', price: 55, category: 'notebooks' },

  // Art & Crafts
  { id: 'crayons-8', name: 'Crayons, 8 colors', unit: 'box', price: 32, category: 'art' },
  { id: 'crayons-16', name: 'Crayons, 16 colors', unit: 'box', price: 58, category: 'art' },
  { id: 'colored-pencils-12', name: 'Colored Pencils, 12 colors', unit: 'box', price: 75, category: 'art' },
  { id: 'oil-pastel', name: 'Oil Pastel, 12 colors', unit: 'box', price: 68, category: 'art' },
  { id: 'glue', name: 'White Glue, 40g', unit: 'bottle', price: 22, category: 'art' },
  { id: 'scissors', name: 'Scissors, Kids Safety', unit: 'pc', price: 35, category: 'art' },
  { id: 'construction-paper', name: 'Construction Paper', unit: 'pack of 10', price: 30, category: 'art' },

  // Office Essentials
  { id: 'stapler', name: 'Stapler, Standard', unit: 'pc', price: 150, category: 'office' },
  { id: 'staple-wire', name: 'Staple Wire #35', unit: 'box', price: 25, category: 'office' },
  { id: 'paper-clips', name: 'Paper Clips, 33mm', unit: 'box of 100', price: 25, category: 'office' },
  { id: 'puncher', name: 'Two-Hole Puncher', unit: 'pc', price: 180, category: 'office' },
  { id: 'clear-tape', name: 'Clear Tape, 1 inch', unit: 'roll', price: 28, category: 'office' },
  { id: 'masking-tape', name: 'Masking Tape, 1 inch', unit: 'roll', price: 35, category: 'office' },
  { id: 'correction-tape', name: 'Correction Tape', unit: 'pc', price: 45, category: 'office' },
  { id: 'calculator', name: 'Calculator, 12-digit', unit: 'pc', price: 350, category: 'office' },
];

export const productById = new Map(products.map((p) => [p.id, p]));
