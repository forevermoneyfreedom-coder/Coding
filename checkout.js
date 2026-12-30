// The shop's WhatsApp number with country code, digits only, e.g. '254700000000'.
// While empty, WhatsApp asks the customer to choose a chat.
const WHATSAPP_NUMBER = '';

// Placeholder delivery pricing: change to your real rates.
const DELIVERY_FEE = 300;
const FREE_DELIVERY_FROM = 10000;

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
  const cart = load();
  if (!cart.length) return;
  const data = new FormData(e.target);
  const message = [
    'Hello FJ Clothing, I would like to order:',
    ...cart.map((i) => `- ${i.qty} x ${product(i.id).name}, size ${i.size}: ${money(product(i.id).price * i.qty)}`),
    `Delivery: ${$('#ship').textContent}`,
    `Total: ${$('#total').textContent}`,
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Address: ${data.get('address')}, ${data.get('city')}`,
    `Payment: ${data.get('pay')}`,
    ...(data.get('notes').trim() ? [`Notes: ${data.get('notes').trim()}`] : []),
  ].join('\n');
  $('#wa').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  $('#message').textContent = message;
  $('#done-text').textContent = 'Open WhatsApp and press Send. Your order is not placed until you do.';
  $('#wa').hidden = $('#message').hidden = $('#sent').hidden = false;
  $('#order').hidden = $('#summary').hidden = true;
  $('#done').hidden = false;
  $('#done').focus();
  scrollTo(0, 0);
};
$('#sent').onclick = () => {
  store([]);
  $('#done-text').textContent = 'Thank you. Your cart is now empty.';
  $('#wa').removeAttribute('href');
  $('#wa').hidden = $('#message').hidden = $('#sent').hidden = true;
};
render();
