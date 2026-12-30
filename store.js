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
  { id: 7, name: 'Canvas Tote', cat: 'Accessories', price: 1800, art: 'tote', color: '#c2a878' },
  { id: 8, name: 'Wool Beanie', cat: 'Accessories', price: 900, art: 'beanie', color: '#8e3b46' },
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
];

// Mockup drawings. B = fabric, D = shadow, L = highlight, S = seam or stitching.
const D = 'fill="#000" opacity=".18"';
const L = 'fill="#fff" opacity=".16"';
const S = 'fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".7"';
const SHAPES = {
  dress: (B) => `<path ${B} d="M36 10l6-1q8 12 16 0l6 1 6 30-5 8 21 70q-36 9-72 0l21-70-5-8z"/>
    <path ${D} d="M35 48q15 5 30 0l1 5q-16 5-32 0zM42 55L28 119l9 2zM57 55l9 66 9-2z"/><path ${L} d="M49 55l-4 67h9z"/>
    <path ${S} d="M36 10l27 37M42 9q8 12 16 0M15 114q35 9 70 0M55 50l5 22M54 50l-2 20"/>`,
  tee: (B) => `<path ${B} d="M34 16q16 9 32 0l26 15-9 20-12-5 2 66q-23 5-46 0l2-66-12 5-9-20z"/>
    <path ${D} d="M29 46l5-8-2 30zM71 46l-5-8 2 30zM38 17q12 13 24 0l-4 1q-8 7-16 0z"/><path ${L} d="M37 30q6 40 2 80l7 1q-2-50-9-81z"/>
    <path ${S} d="M36 17q14 17 28 0M11 46l12 5M89 46l-12 5M28 107q22 5 44 0M34 24v88M42 30v80M50 32v82M58 30v80M66 24v88"/>`,
  sweater: (B) => `<path ${B} d="M36 14q14 7 28 0l16 9q8 6 10 30l6 49-13 3-10-46 1 54q-24 5-48 0l1-54-10 46-13-3 6-49q2-24 10-30z"/>
    <path ${D} d="M26 104q24 5 48 0v9q-24 5-48 0zM5 93l13 3-1 9-13-3zM95 93l-13 3 1 9 13-3zM37 15q13 14 26 0l-3 1q-10 9-20 0z"/><path ${L} d="M22 30q-6 20-10 58l6 1q2-34 9-52z"/>
    <path ${S} d="M37 16q13 17 26 0M27 36l1 31M73 36l-1 31M30 105v9M37 107v9M44 108v9M51 108v9M58 108v9M65 107v9M70 105v9M50 36q-5 6 0 12t0 12 0 12 0 12 0 12"/>`,
  shirt: (B) => `<path ${B} d="M37 14h26l19 10q6 8 8 32l5 46-12 3-10-47 1 54q-12 10-24 3-12 7-24-3l1-54-10 47-12-3 5-46q2-24 8-32z"/>
    <path ${L} d="M37 14l13 14-11 7-7-18zM63 14L50 28l11 7 7-18zM47 30h6v85h-6z"/><path ${D} d="M38 14l12 12 12-12q-12-5-24 0zM28 57l-1 25 4-42zM72 57l1 25-4-42z"/>
    <path ${S} d="M37 14l13 14-11 7-7-18M63 14L50 28l11 7 7-18M47 30v86M53 30v86M57 47h13v13l-6 3-7-3zM7 93l12 3M93 93l-12 3"/>
    <g fill="#fff"><circle cx="50" cy="39" r="1.3"/><circle cx="50" cy="54" r="1.3"/><circle cx="50" cy="69" r="1.3"/><circle cx="50" cy="84" r="1.3"/><circle cx="50" cy="99" r="1.3"/></g>`,
  trousers: (B) => `<path ${B} d="M29 8h42l3 16 7 96H59l-9-70-9 70H19l7-96z"/>
    <path ${D} d="M29 8h42l1 8H28zM50 24v26l-4 30 1-48zM19 113h23l-1 7H19zM58 113h23v7H59z"/><path ${L} d="M32 28l-5 86h6l5-84z"/>
    <path ${S} d="M28 16h44M50 16v34M50 40q7 0 7-10V16M28 30q12-2 13-14M72 30q-12-2-13-14M34 34l-4 78M66 34l4 78M36 8v8M64 8v8"/>
    <circle cx="50" cy="12" r="1.5" fill="#fff" opacity=".8"/>`,
  jacket: (B) => `<path ${B} d="M36 14h28l18 11q6 8 8 30l5 45-13 3-10-44 1 52H27l1-52-10 44-13-3 5-45q2-22 8-30z"/>
    <path ${D} d="M27 100h46v11H27zM5 91l13 3-1 9-13-3zM95 91l-13 3 1 9 13-3zM40 14l10 18 10-18z"/><path ${L} d="M36 14l14 18-13 4-6-18zM64 14L50 32l13 4 6-18z"/>
    <path ${S} d="M36 14l14 18-13 4-6-18M64 14L50 32l13 4 6-18M50 32v79M29 46h17M54 46h17M31 52h13v5l-6 4-7-4zM56 52h13v5l-6 4-7-4zM34 64l-2 36M66 64l2 36M27 100h46"/>
    <g fill="#c8a35a"><circle cx="50" cy="42" r="1.7"/><circle cx="50" cy="58" r="1.7"/><circle cx="50" cy="74" r="1.7"/><circle cx="50" cy="90" r="1.7"/><circle cx="50" cy="105" r="1.7"/></g>`,
  skirt: (B) => `<path ${B} d="M33 22h34l19 88q-6 7-12 2-6 8-12 2-6 8-12 1-6 7-12-1-6 6-12-2-6 5-12-2z"/>
    <path ${D} d="M33 22h34l2 9H31zM38 31L26 112l8 1zM47 31l-4 83h7zM55 31l4 83 6-1zM63 31l13 81 7-2z"/><path ${L} d="M42 31l-7 81 6 1zM51 31v83l5-1zM59 31l9 82 5-1z"/>
    <path ${S} d="M31 31h38M50 22v9"/>`,
  hoodie: (B) => `<path ${B} d="M35 32q-3-24 15-24t15 24l15 7q8 7 10 26l5 38-13 3-9-38 1 46q-24 5-48 0l1-46-9 38-13-3 5-38q2-19 10-26z"/>
    <path ${D} d="M40 32q0-18 10-18t10 18q-10 14-20 0zM26 105q24 5 48 0v9q-24 5-48 0zM5 94l13 3-1 8-13-3zM95 94l-13 3 1 8 13-3zM34 74h32l5 24H29z"/><path ${L} d="M22 44q-6 18-9 44l6 1q1-24 8-40z"/>
    <path ${S} d="M35 32q15 28 30 0M34 74h32l5 24H29zM26 105q24 5 48 0M28 52l1 20M72 52l-1 20"/>
    <path fill="none" stroke="#fff" stroke-width="1.2" d="M45 42l-2 22M55 42l2 22"/>`,
  tote: (B) => `<path fill="none" stroke="#7a5c33" stroke-width="5" d="M36 56V34q14-28 28 0v22"/><path ${B} d="M18 46h64l7 68q-39 6-78 0z"/>
    <path ${D} d="M18 46h64l1 8H17zM82 46l7 68-12 2z"/><path ${L} d="M24 56l-5 56 8 1 3-57z"/>
    <path ${S} d="M17 54h66M32 56h8v10h-8zM60 56h8v10h-8zM13 108q37 6 74 0"/>`,
  beanie: (B) => `<circle cx="50" cy="28" r="12" ${B}/><path ${B} d="M22 88q-2-52 28-52t28 52z"/><path ${B} d="M18 84q32 8 64 0v24q-32 8-64 0z"/>
    <path ${D} d="M18 84q32 8 64 0v5q-32 8-64 0zM56 19q12 10-1 21 12-3 13-12t-12-9z"/><path ${L} d="M34 46q-9 14-8 38l7 1q-2-24 7-40z"/>
    <path ${S} d="M26 88v22M34 89v23M42 90v23M50 90v24M58 90v23M66 89v23M74 88v22M38 44q-6 16-4 42M50 37v51M62 44q6 16 4 42M44 22l4 6M56 24l-5 7M47 35l1-7"/>`,
  cap: (B) => `<path ${B} d="M20 78q0-40 34-40t30 40z"/><path ${B} d="M18 76q34-12 66 2 10 5 8 11-4 9-30 4-22-6-44-4z"/>
    <path ${D} d="M18 85q22-2 44 4 26 5 30-4v6q-6 8-30 3-22-6-44-4z"/><path ${L} d="M30 70q0-24 20-29-12 10-13 28z"/>
    <circle cx="53" cy="38" r="3" ${B}/><path ${S} d="M53 40q-16 8-18 34M53 40q14 8 18 35M19 77q34-8 65 2M40 56h2M62 57h2"/>`,
};

const SIZES = { Women: ['XS', 'S', 'M', 'L', 'XL'], Men: ['S', 'M', 'L', 'XL', 'XXL'], Footwear: ['39', '40', '41', '42', '43', '44', '45'], Accessories: ['One size'] };
const $ = (s) => document.querySelector(s);
const money = (n) => `KSh ${n.toLocaleString('en-KE')}`;
const art = (p) => p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : `<svg viewBox="0 0 100 128" role="img" aria-label="${p.name}">${SHAPES[p.art](`fill="${p.color}"`)}</svg>`;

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
