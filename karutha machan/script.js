const fruits = [
  { id: 'apple', name: 'Royal Apple', detail: 'Himachal Pradesh · 4 pcs', price: 180, unit: '₹180', tag: 'POPULAR', category: 'popular', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=85' },
  { id: 'banana', name: 'Yelakki Banana', detail: 'Tamil Nadu · 1 dozen', price: 75, unit: '₹75', tag: 'FRESH TODAY', category: 'popular', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=85' },
  { id: 'orange', name: 'Nagpur Orange', detail: 'Nagpur · 1 kg', price: 120, unit: '₹120', tag: 'JUICY', category: 'seasonal', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=85' },
  { id: 'mango', name: 'Alphonso Mango', detail: 'Ratnagiri · 1 kg', price: 320, unit: '₹320', tag: 'SEASONAL', category: 'seasonal', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=85' },
  { id: 'strawberry', name: 'Fresh Strawberry', detail: 'Ooty · 250 g', price: 160, unit: '₹160', tag: 'FRESH TODAY', category: 'seasonal', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=700&q=85' },
  { id: 'pineapple', name: 'Honey Pineapple', detail: 'Pollachi · 1 pc', price: 110, unit: '₹110', tag: 'SWEET', category: 'popular', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=85' },
  { id: 'grapes', name: 'Green Grapes', detail: 'Nashik · 500 g', price: 95, unit: '₹95', tag: 'CRISP', category: 'popular', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=700&q=85' },
  { id: 'watermelon', name: 'Mini Watermelon', detail: 'Madurai · 1 pc', price: 90, unit: '₹90', tag: 'HYDRATING', category: 'seasonal', image: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=700&q=85' }
];

const cart = {};
const loginPage = document.getElementById('loginPage');
const shopPage = document.getElementById('shopPage');
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const fruitGrid = document.getElementById('fruitGrid');
const cartDrawer = document.getElementById('cartDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const cartItems = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');

function renderFruits() {
  const search = document.getElementById('searchInput').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;
  const visibleFruits = fruits.filter((fruit) => {
    const matchesSearch = fruit.name.toLowerCase().includes(search) || fruit.detail.toLowerCase().includes(search);
    const matchesCategory = category === 'all' || fruit.category === category;
    return matchesSearch && matchesCategory;
  });
  fruitGrid.innerHTML = visibleFruits.length ? visibleFruits.map((fruit) => `
    <article class="fruit-card">
      <div class="fruit-image"><img src="${fruit.image}" alt="${fruit.name}" loading="lazy"><span class="fruit-tag">${fruit.tag}</span><button class="add-button" data-add="${fruit.id}" aria-label="Add ${fruit.name} to cart">+</button></div>
      <div class="fruit-meta"><div><h3>${fruit.name}</h3><p>${fruit.detail}</p></div><span class="fruit-price">${fruit.unit}</span></div>
    </article>`).join('') : '<p class="no-results">No fruits found. Try another search.</p>';
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const total = entries.reduce((sum, [id, quantity]) => sum + fruits.find((fruit) => fruit.id === id).price * quantity, 0);
  cartCount.textContent = count;
  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const fruit = fruits.find((item) => item.id === id);
    return `<div class="cart-row"><img src="${fruit.image}" alt="${fruit.name}"><div><h3>${fruit.name}</h3><p>${fruit.unit}</p><div class="qty-controls"><button data-decrease="${id}" aria-label="Decrease quantity">−</button><span>${quantity}</span><button data-increase="${id}" aria-label="Increase quantity">+</button></div></div><span class="row-total">₹${fruit.price * quantity}</span></div>`;
  }).join('');
  emptyCart.style.display = entries.length ? 'none' : 'block';
  cartTotal.textContent = `₹${total}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function setCartOpen(open) {
  cartDrawer.classList.toggle('open', open);
  drawerOverlay.classList.toggle('open', open);
  cartDrawer.setAttribute('aria-hidden', String(!open));
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  if (!username || !password) {
    loginMessage.textContent = 'Please enter your username and password.';
    return;
  }
  loginPage.classList.add('hidden');
  shopPage.classList.remove('hidden');
  window.scrollTo(0, 0);
});

document.getElementById('togglePassword').addEventListener('click', (event) => {
  const password = document.getElementById('password');
  const isHidden = password.type === 'password';
  password.type = isHidden ? 'text' : 'password';
  event.currentTarget.textContent = isHidden ? 'HIDE' : 'SHOW';
});

document.getElementById('forgotLink').addEventListener('click', (event) => {
  event.preventDefault();
  showToast('Password reset link coming soon.');
});
document.getElementById('createAccount').addEventListener('click', (event) => {
  event.preventDefault();
  document.getElementById('signupModal').classList.add('open');
  document.getElementById('signupModal').setAttribute('aria-hidden', 'false');
});
document.getElementById('closeSignup').addEventListener('click', closeSignupModal);
document.getElementById('signupModal').addEventListener('click', (event) => {
  if (event.target.id === 'signupModal') closeSignupModal();
});
document.querySelectorAll('.social-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('socialOptions').classList.add('is-hidden');
    document.getElementById('socialSignupForm').classList.add('is-visible');
    document.getElementById('selectedProvider').textContent = button.dataset.provider;
    document.getElementById('socialEmail').focus();
  });
});
document.getElementById('backToProviders').addEventListener('click', () => {
  document.getElementById('socialOptions').classList.remove('is-hidden');
  document.getElementById('socialSignupForm').classList.remove('is-visible');
});
document.getElementById('toggleSocialPassword').addEventListener('click', (event) => {
  const password = document.getElementById('socialPassword');
  const isHidden = password.type === 'password';
  password.type = isHidden ? 'text' : 'password';
  event.currentTarget.textContent = isHidden ? 'HIDE' : 'SHOW';
});
document.getElementById('socialSignupForm').addEventListener('submit', (event) => {
  event.preventDefault();
  closeSignupModal();
  showToast(`${document.getElementById('selectedProvider').textContent} account details saved for demo.`);
  event.currentTarget.reset();
  document.getElementById('socialOptions').classList.remove('is-hidden');
  document.getElementById('socialSignupForm').classList.remove('is-visible');
});
document.getElementById('logoutButton').addEventListener('click', () => {
  shopPage.classList.add('hidden');
  loginPage.classList.remove('hidden');
  loginForm.reset();
});
document.getElementById('cartButton').addEventListener('click', () => setCartOpen(true));
document.getElementById('closeCart').addEventListener('click', () => setCartOpen(false));
drawerOverlay.addEventListener('click', () => setCartOpen(false));
document.getElementById('checkoutButton').addEventListener('click', () => {
  if (!Object.keys(cart).length) {
    showToast('Add a fruit to your basket first.');
    return;
  }
  document.getElementById('paymentTotal').textContent = cartTotal.textContent;
  document.getElementById('paymentModal').classList.add('open');
  document.getElementById('paymentModal').setAttribute('aria-hidden', 'false');
});
document.getElementById('closePayment').addEventListener('click', closePaymentModal);
document.querySelectorAll('.payment-button').forEach((button) => {
  button.addEventListener('click', () => {
    closePaymentModal();
    setCartOpen(false);
    showToast(`${button.dataset.payment} selected for ${cartTotal.textContent}.`);
  });
});
document.getElementById('searchInput').addEventListener('input', renderFruits);
document.getElementById('categoryFilter').addEventListener('change', renderFruits);

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  const increaseButton = event.target.closest('[data-increase]');
  const decreaseButton = event.target.closest('[data-decrease]');
  if (addButton) {
    const id = addButton.dataset.add;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    setCartOpen(true);
    showToast(`${fruits.find((fruit) => fruit.id === id).name} added to basket`);
  }
  if (increaseButton) {
    const id = increaseButton.dataset.increase;
    cart[id] += 1;
    renderCart();
  }
  if (decreaseButton) {
    const id = decreaseButton.dataset.decrease;
    cart[id] -= 1;
    renderCart();
  }
});

renderFruits();
renderCart();

function closeSignupModal() {
  document.getElementById('signupModal').classList.remove('open');
  document.getElementById('signupModal').setAttribute('aria-hidden', 'true');
}

function closePaymentModal() {
  document.getElementById('paymentModal').classList.remove('open');
  document.getElementById('paymentModal').setAttribute('aria-hidden', 'true');
}
