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

let filter = 'All';
let bag = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('bag')) || [];
    return saved.filter((i) => PRODUCTS.some((p) => p.id === i.id) && i.qty > 0);
  } catch { return []; }
}

function renderGrid() {
  const sort = $('#sort').value;
  const list = PRODUCTS.filter((p) => filter === 'All' || p.cat === filter);
  if (sort) list.sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));
  $('#grid').innerHTML = list.map((p) => `<li><button class="card" data-id="${p.id}"><span class="pic">${art(p)}</span><b>${p.name}</b><small>${money(p.price)}</small></button></li>`).join('');
  $('#filters').innerHTML = ['All', ...Object.keys(SIZES)].map((c) => `<button data-filter="${c}" aria-pressed="${c === filter}">${c}</button>`).join('');
}

function openProduct(p) {
  const d = $('#product');
  const sizes = SIZES[p.cat];
  let size = sizes.length === 1 ? sizes[0] : null;
  d.innerHTML = `<div class="row"><span class="muted">${p.cat}</span><button class="link" data-close>Close</button></div>
    <div class="detail"><span class="pic">${art(p)}</span><div><h2>${p.name}</h2><p>${money(p.price)}</p>
    <div class="sizes">${sizes.map((s) => `<button data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join('')}</div>
    <button class="btn" id="add">${size ? 'Add to bag' : 'Select a size'}</button></div></div>`;
  const add = d.querySelector('#add');
  add.disabled = !size;
  d.querySelectorAll('[data-size]').forEach((b) => (b.onclick = () => {
    size = b.dataset.size;
    d.querySelectorAll('[data-size]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    add.disabled = false;
    add.textContent = 'Add to bag';
  }));
  add.onclick = () => {
    const item = bag.find((i) => i.id === p.id && i.size === size);
    if (item) item.qty++;
    else bag.push({ id: p.id, size, qty: 1 });
    save();
    d.close();
    $('#bag').showModal();
  };
  d.showModal();
}

function save() {
  try { localStorage.setItem('bag', JSON.stringify(bag)); } catch {}
  renderBag();
}

function renderBag() {
  let total = 0, count = 0;
  $('#bag-items').innerHTML = bag.map((item, n) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    total += p.price * item.qty;
    count += item.qty;
    return `<li>${art(p)}<div><b>${p.name}</b><br><span class="muted">${item.size} · ${money(p.price)}</span><br>
      <button class="link" data-qty="-1" data-n="${n}" aria-label="Remove one">−</button> ${item.qty}
      <button class="link" data-qty="1" data-n="${n}" aria-label="Add one">+</button></div></li>`;
  }).join('') || '<li class="muted">Your bag is empty.</li>';
  $('#count').textContent = count;
  $('#subtotal').textContent = money(total);
  $('#checkout').disabled = !count;
  $('#checkout-msg').textContent = '';
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (t.dataset.id) openProduct(PRODUCTS.find((p) => p.id === +t.dataset.id));
  if (t.dataset.filter || t.dataset.go) { filter = t.dataset.filter || t.dataset.go; renderGrid(); }
  if ('close' in t.dataset) t.closest('dialog').close();
  if (t.dataset.qty) {
    const n = +t.dataset.n;
    bag[n].qty += +t.dataset.qty;
    if (bag[n].qty < 1) bag.splice(n, 1);
    save();
  }
});
$('#sort').onchange = renderGrid;
$('#open-bag').onclick = () => $('#bag').showModal();
$('#checkout').onclick = () => ($('#checkout-msg').textContent = 'Payments are not connected yet. No order was placed.');
$('#signup').onsubmit = (e) => {
  e.preventDefault();
  $('#signup-msg').textContent = 'Sign-ups are not connected yet. Your email was not saved.';
};
$('#hero-art').innerHTML = art(PRODUCTS[0]);
renderGrid();
renderBag();
