// Placeholder delivery pricing: change to your real rates.
const DELIVERY_FEE = 6;
const FREE_DELIVERY_FROM = 150;

function render() {
  const cart = load();
  const sub = subtotal(cart);
  const fee = sub >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  $('#empty').hidden = !!cart.length;
  $('#order').hidden = $('#summary').hidden = !cart.length;
  $('#lines').innerHTML = cart.map((i) => {
    const p = product(i.id);
    return `<li class="row"><span>${p.name}<br><small class="muted">${i.size} × ${i.qty}</small></span><span>${money(p.price * i.qty)}</span></li>`;
  }).join('');
  $('#sub').textContent = money(sub);
  $('#ship').textContent = fee ? money(fee) : 'Free';
  $('#total').textContent = money(sub + fee);
}

$('#order').onsubmit = (e) => {
  e.preventDefault();
  render(); // the cart may have changed in another tab
  if (!load().length) return;
  const data = new FormData(e.target);
  $('#done-text').textContent = `Thank you, ${data.get('name')}. Total ${$('#total').textContent}, ${data.get('pay').toLowerCase()}. This order was not sent or charged.`;
  store([]);
  $('#order').hidden = $('#summary').hidden = true;
  $('#done').hidden = false;
  $('#done').focus();
  scrollTo(0, 0);
};
render();
