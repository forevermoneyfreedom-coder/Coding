// Placeholder catalogue: edit names, prices and colours here.
const PRODUCTS = [
  { id: 1, name: 'Linen Wrap Dress', cat: 'Women', price: 98, art: 'dress', color: '#a4502f' },
  { id: 2, name: 'Ribbed Cotton Tee', cat: 'Women', price: 34, art: 'tee', color: '#7d8a6a' },
  { id: 3, name: 'Wide-Leg Trousers', cat: 'Women', price: 86, art: 'trousers', color: '#3d4a5c' },
  { id: 4, name: 'Merino Crew Sweater', cat: 'Men', price: 110, art: 'sweater', color: '#5b4a3f' },
  { id: 5, name: 'Oxford Shirt', cat: 'Men', price: 72, art: 'shirt', color: '#8ca0b8' },
  { id: 6, name: 'Straight Chinos', cat: 'Men', price: 78, art: 'trousers', color: '#a99674' },
  { id: 7, name: 'Canvas Tote', cat: 'Accessories', price: 42, art: 'tote', color: '#c2a878' },
  { id: 8, name: 'Wool Beanie', cat: 'Accessories', price: 28, art: 'beanie', color: '#8e3b46' },
];

const SHAPES = {
  dress: 'M38 10h8q4 8 8 0h8l4 28-6 6 20 70H20l20-70-6-6z',
  tee: 'M34 16h10q6 10 12 0h10l24 18-10 18-10-6v66H30V46l-10 6-10-18z',
  sweater: 'M34 16h10q6 8 12 0h10l18 12 10 74-14 3-7-52v59H27V53l-7 52-14-3 10-74z',
  shirt: 'M34 14h10l6 12 6-12h10l18 14 8 70-13 3-7-50v61H28V51l-7 50-13-3 8-70z',
  trousers: 'M28 10h44l8 108H59l-9-72-9 72H20z',
  tote: 'M20 46h14V34q16-34 32 0v12h14l6 70H14zm21 0h18V35q-9-20-18 0z',
  beanie: 'M22 82q0-52 28-52t28 52h4v22H18V82zM50 14a9 9 0 100 18 9 9 0 100-18z',
};

const SIZES = { Women: ['XS', 'S', 'M', 'L', 'XL'], Men: ['S', 'M', 'L', 'XL', 'XXL'], Accessories: ['One size'] };
const $ = (s) => document.querySelector(s);
const money = (n) => `$${n.toFixed(2)}`;
const art = (p) => `<svg viewBox="0 0 100 128" role="img" aria-label="${p.name}"><path fill="${p.color}" d="${SHAPES[p.art]}"/></svg>`;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('cart')) || [];
    return saved.filter((i) => PRODUCTS.some((p) => p.id === i.id) && i.qty > 0);
  } catch { return []; }
}

const product = (id) => PRODUCTS.find((p) => p.id === id);
const subtotal = (cart) => cart.reduce((t, i) => t + product(i.id).price * i.qty, 0);
function store(cart) {
  try { localStorage.setItem('cart', JSON.stringify(cart)); } catch {}
}
