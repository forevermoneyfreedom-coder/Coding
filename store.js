// Placeholder catalogue: edit names, prices and pictures here.
// photos/ holds sample pictures from other brands. Replace them with FJ Clothing photos before launch.
const PRODUCTS = [
  { id: 13, name: 'White Print-Trim Hoodie', cat: 'Men', price: 3800, img: 'photos/white-print-hoodie.jpg' },
  { id: 14, name: 'Black Print-Trim Hoodie', cat: 'Men', price: 3800, img: 'photos/black-print-hoodie.jpg' },
  { id: 15, name: 'Pink Drape Midi Dress', cat: 'Women', price: 5200, img: 'photos/pink-drape-dress.jpg' },
  { id: 16, name: 'Black Long-Sleeve Dress', cat: 'Women', price: 4500, img: 'photos/black-long-sleeve-dress.jpg' },
  { id: 17, name: 'Black V-Neck Dress', cat: 'Women', price: 4200, img: 'photos/black-v-neck-dress.jpg' },
  { id: 18, name: 'Ivory Cami & Shorts Set', cat: 'Women', price: 2500, img: 'photos/ivory-cami-set.jpg' },
  { id: 19, name: 'Red Plaid Pyjama Set', cat: 'Women', price: 3200, img: 'photos/red-plaid-pyjamas.jpg' },
  { id: 20, name: 'Grey Satin Cami Set', cat: 'Women', price: 2800, img: 'photos/grey-satin-set.jpg' },
  { id: 21, name: 'Plum Satin Slip Dress', cat: 'Women', price: 2600, img: 'photos/plum-slip-dress.jpg' },
  { id: 22, name: 'Blazer & Straight Jeans', cat: 'Women', price: 6500, img: 'photos/blazer-and-jeans.jpg' },
  { id: 23, name: 'Washed Relaxed Jeans', cat: 'Men', price: 3400, img: 'photos/relaxed-jeans.jpg' },
  { id: 24, name: 'Charcoal Straight Trousers', cat: 'Men', price: 3200, img: 'photos/dark-trousers.jpg' },
  { id: 25, name: 'White Logo Cap', cat: 'Accessories', price: 1200, img: 'photos/white-logo-cap.jpg' },
  { id: 26, name: 'Red Logo Cap', cat: 'Accessories', price: 1200, img: 'photos/red-logo-cap.jpg' },
  { id: 27, name: 'Navy Running Sneakers', cat: 'Footwear', price: 6500, img: 'photos/navy-runners.jpg' },
  { id: 28, name: 'White Court Sneakers', cat: 'Footwear', price: 5800, img: 'photos/white-court-sneakers.jpg' },
  { id: 29, name: 'Grey & Orange Trainers', cat: 'Footwear', price: 7200, img: 'photos/colour-trainers.jpg' },
  { id: 30, name: 'White Knit Sneakers', cat: 'Footwear', price: 4800, img: 'photos/white-knit-sneakers.jpg' },
  { id: 31, name: 'White Classic Sneakers', cat: 'Footwear', price: 5500, img: 'photos/white-classic-sneakers.jpg' },
  { id: 32, name: 'Grey Joggers', cat: 'Men', price: 2800, img: 'photos/grey-joggers.jpg' },
  { id: 33, name: 'Black Sweat Shorts', cat: 'Men', price: 2200, img: 'photos/black-sweat-shorts.jpg' },
  { id: 34, name: 'Grey Logo Hoodie', cat: 'Men', price: 3600, img: 'photos/grey-logo-hoodie.jpg' },
  { id: 35, name: 'Green Graphic Tee', cat: 'Men', price: 1600, img: 'photos/green-graphic-tee.jpg' },
  { id: 36, name: 'Camo Running Shorts', cat: 'Men', price: 1800, img: 'photos/camo-running-shorts.jpg' },
  { id: 37, name: 'Camo Running Vest', cat: 'Men', price: 1500, img: 'photos/camo-running-vest.jpg' },
  { id: 38, name: 'Camo Running Tee', cat: 'Men', price: 1700, img: 'photos/camo-running-tee.jpg' },
  { id: 39, name: 'Blue Running Shorts', cat: 'Men', price: 1900, img: 'photos/blue-running-shorts.jpg' },
  { id: 40, name: 'Kids Tee', cat: 'Kids', price: 900, img: 'photos/kids-tee.svg' },
  { id: 41, name: 'Kids Hoodie', cat: 'Kids', price: 1800, img: 'photos/kids-hoodie.svg' },
  { id: 42, name: 'Kids Dress', cat: 'Kids', price: 1600, img: 'photos/kids-dress.svg' },
  { id: 43, name: 'Kids Trousers', cat: 'Kids', price: 1400, img: 'photos/kids-trousers.svg' },
  { id: 44, name: 'Kids Denim Jacket', cat: 'Kids', price: 2200, img: 'photos/kids-jacket.svg' },
  { id: 45, name: 'Kids Pleated Skirt', cat: 'Kids', price: 1200, img: 'photos/kids-skirt.svg' },
];

const SIZES = { Women: ['XS', 'S', 'M', 'L', 'XL'], Men: ['S', 'M', 'L', 'XL', 'XXL'], Kids: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'], Footwear: ['39', '40', '41', '42', '43', '44', '45'], Accessories: ['One size'] };
const $ = (s) => document.querySelector(s);
const money = (n) => `KSh ${n.toLocaleString('en-KE')}`;
const art = (p) => `<img src="${p.img}" alt="${p.name}" loading="lazy">`;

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
