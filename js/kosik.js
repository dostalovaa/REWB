let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function formatPrice(number) {
  return number.toLocaleString('cs-CZ') + ' Kč';
}

function renderCart() {
  const content = document.getElementById('kosik-obsah');
  const counter = document.getElementById('pocet');

  let items = 0;
  cart.forEach(p => items += p.qty);
  counter.textContent = items;
  counter.hidden = items === 0;

  renderCartPage();

  if (cart.length === 0) {
    content.innerHTML = `
      <div class="text-center py-4">
        <i class="bi bi-bag fs-1 text-muted"></i>
        <p class="fw-bold mt-3 mb-1">Tvůj košík je prázdný</p>
        <p class="text-muted small mb-0">Vyber si něco z naší nabídky.</p>
      </div>`;
    return;
  }

  let html = '';
  let total = 0;
  cart.forEach((p, i) => {
    total += p.price * p.qty;
    html += `
      <div class="d-flex align-items-center gap-3 mb-3">
        <img src="${p.image}" width="60" class="rounded" alt="${p.name}">
        <div class="flex-grow-1">
          <strong>${p.name}</strong><br>
          <small class="text-muted">${p.qty} ks × ${formatPrice(p.price)}</small>
        </div>
        <button type="button" class="btn btn-sm btn-outline-dark" onclick="removeItem(${i})">
          <i class="bi bi-trash"></i>
        </button>
      </div>`;
  });
  html += `
    <hr>
    <div class="d-flex justify-content-between fw-bold fs-5">
      <span>Celkem</span><span>${formatPrice(total)}</span>
    </div>`;
  content.innerHTML = html;
}

function renderCartPage() {
  const list = document.getElementById('cart-page');
  if (!list) return;

  let subtotal = 0;
  cart.forEach(p => subtotal += p.price * p.qty);

  let shipping = 0;
  if (subtotal > 0 && subtotal < 1500) {
    shipping = 99;
  }

  let shippingText = 'zdarma';
  if (subtotal === 0) shippingText = '-';
  if (shipping > 0) shippingText = formatPrice(shipping);

  document.getElementById('subtotal').textContent = formatPrice(subtotal);
  document.getElementById('shipping').textContent = shippingText;
  document.getElementById('total').textContent = formatPrice(subtotal + shipping);
  document.getElementById('order').disabled = cart.length === 0;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-bag fs-1 text-muted"></i>
        <p class="fw-bold mt-3 mb-1">Tvůj košík je prázdný</p>
        <a href="produkty.html" class="btn btn-dark mt-3">Prohlédnout katalog</a>
      </div>`;
    return;
  }

  let html = '';
  cart.forEach((p, i) => {
    html += `
      <div class="d-flex flex-wrap align-items-center gap-3 border-bottom py-3">
        <img src="${p.image}" width="80" class="rounded" alt="${p.name}">
        <div class="flex-grow-1">
          <strong>${p.name}</strong><br>
          <small class="text-muted text-nowrap">${formatPrice(p.price)} / ks</small>
        </div>
        <div class="d-flex align-items-center gap-3 ms-auto">
          <div class="btn-group btn-group-sm">
            <button type="button" class="btn btn-outline-dark" onclick="changeQty(${i}, -1)"><i class="bi bi-dash"></i></button>
            <span class="btn btn-outline-dark disabled">${p.qty}</span>
            <button type="button" class="btn btn-outline-dark" onclick="changeQty(${i}, 1)"><i class="bi bi-plus"></i></button>
          </div>
          <strong class="text-nowrap">${formatPrice(p.price * p.qty)}</strong>
          <button type="button" class="btn btn-sm btn-outline-dark" onclick="removeItem(${i})">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>`;
  });
  list.innerHTML = html;
}

function changeQty(i, change) {
  cart[i].qty += change;
  if (cart[i].qty < 1) {
    cart.splice(i, 1);
  }
  saveCart();
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  saveCart();
  renderCart();
}

function addToCart(e) {
  e.preventDefault();
  const button = e.currentTarget;
  const card = button.closest('.card');
  const name = card.querySelector('.card-title').textContent;
  const image = card.querySelector('img').getAttribute('src');
  const priceText = card.querySelector('.card-text span').textContent;
  const price = parseInt(priceText.replace(/\D/g, ''));

  const item = cart.find(p => p.name === name);
  if (item) {
    item.qty++;
  } else {
    cart.push({ name: name, image: image, price: price, qty: 1 });
  }
  saveCart();
  renderCart();

  button.innerHTML = '<i class="bi bi-check-lg"></i> Přidáno';
  setTimeout(() => {
    button.innerHTML = '<i class="bi bi-cart-plus"></i> Do košíku';
  }, 1200);
}

function placeOrder() {
  cart = [];
  saveCart();
  renderCart();
  document.getElementById('order-done').hidden = false;
}

document.querySelectorAll('.pridat').forEach(button => {
  button.addEventListener('click', addToCart);
});

const orderButton = document.getElementById('order');
if (orderButton) {
  orderButton.addEventListener('click', placeOrder);
}

renderCart();
