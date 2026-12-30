let filter = 'All';
let bag = load();
let query = '';
let maxPrice = 0;

const card = (p) => `<li><button class="card" data-id="${p.id}"><span class="pic">${art(p)}</span><span class="info"><span><b>${p.name}</b><small>${money(p.price)}</small></span><span class="pill">Add</span></span></button></li>`;
const NEW_IN = [27, 13, 15, 33, 28, 21, 25, 14];

function renderGrid() {
  const sort = $('#sort').value;
  const list = PRODUCTS.filter((p) => (filter === 'All' || p.cat === filter)
    && (!maxPrice || p.price < maxPrice)
    && `${p.name} ${p.cat}`.toLowerCase().split(/\W+/).some((w) => w.startsWith(query)));
  if (sort) list.sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));
  $('#grid').innerHTML = list.map(card).join('');
  if ($('#found')) $('#found').textContent = !list.length ? 'Nothing matches. Try another word or category.'
    : [query && `Results for “${query}”`, maxPrice && `Under ${money(maxPrice)}`].filter(Boolean).join(' · ');
  $('#filters').innerHTML = ['All', ...Object.keys(SIZES)].map((c) => `<button data-filter="${c}" aria-pressed="${c === filter}">${c}</button>`).join('');
}

function openProduct(p) {
  const d = $('#product');
  const sizes = SIZES[p.cat];
  let size = sizes.length === 1 ? sizes[0] : null;
  d.innerHTML = `<div class="row"><span class="muted">${p.cat}</span><button class="link" data-close>Close</button></div>
    <div class="detail"><span class="pic">${art(p)}</span><div><h2>${p.name}</h2><p>${money(p.price)}</p>
    <div class="sizes">${sizes.map((s) => `<button data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join('')}</div>
    <button class="btn" id="add">${size ? 'Add to cart' : 'Select a size'}</button></div></div>`;
  const add = d.querySelector('#add');
  add.disabled = !size;
  d.querySelectorAll('[data-size]').forEach((b) => (b.onclick = () => {
    size = b.dataset.size;
    d.querySelectorAll('[data-size]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    add.disabled = false;
    add.textContent = 'Add to cart';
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
  store(bag);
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
      <button class="link" data-qty="1" data-n="${n}" aria-label="Add one">+</button>
      <button class="link muted" data-remove="${n}">Remove</button></div></li>`;
  }).join('') || '<li class="muted">Your cart is empty.</li>';
  $('#count').textContent = count;
  $('#subtotal').textContent = money(total);
  $('#checkout').hidden = !count;
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (t.dataset.scroll) {
    const rail = $(t.dataset.rail ? `#rail-${t.dataset.rail}` : '#rail');
    rail.scrollBy({ left: +t.dataset.scroll * rail.clientWidth * 0.8, behavior: 'smooth' });
  }
  if (t.dataset.id) openProduct(PRODUCTS.find((p) => p.id === +t.dataset.id));
  if (t.dataset.filter || t.dataset.go || t.dataset.under) {
    filter = t.dataset.filter || t.dataset.go || 'All';
    maxPrice = +t.dataset.under || 0;
    query = '';
    if ($('#search')) $('#search').value = '';
    renderGrid();
  }
  if ('close' in t.dataset) t.closest('dialog').close();
  if (t.dataset.remove) { bag.splice(+t.dataset.remove, 1); save(); }
  if (t.dataset.qty) {
    const n = +t.dataset.n;
    bag[n].qty += +t.dataset.qty;
    if (bag[n].qty < 1) bag.splice(n, 1);
    save();
  }
});
$('#sort').onchange = renderGrid;
if ($('#search-form')) {
  $('#search').oninput = () => {
    query = $('#search').value.trim().toLowerCase();
    filter = 'All';
    maxPrice = 0;
    renderGrid();
  };
  $('#search-form').onsubmit = (e) => {
    e.preventDefault();
    if (location.hash === '#shop') $('#shop').scrollIntoView();
    else location.hash = 'shop';
  };
}
document.querySelectorAll('[data-count]').forEach((el) => (el.textContent = PRODUCTS.filter((p) => p.cat === el.dataset.count).length));
$('#open-bag').onclick = () => $('#bag').showModal();
$('#signup').onsubmit = (e) => {
  e.preventDefault();
  $('#signup-msg').textContent = 'Sign-ups are not connected yet. Your email was not saved.';
};
document.querySelectorAll('[data-art]').forEach((el) => (el.innerHTML = art(product(+el.dataset.art))));
if ($('#rail')) $('#rail').innerHTML = NEW_IN.map((id) => card(product(id))).join('');
['Footwear', 'Kids'].forEach((c) => $(`#rail-${c}`) && ($(`#rail-${c}`).innerHTML = PRODUCTS.filter((p) => p.cat === c).map(card).join('')));
renderGrid();
renderBag();
addEventListener('pageshow', () => { bag = load(); renderBag(); });
