const products = [
  {
    id: 'vienna-kota',
    name: 'Vienna & Chips Kota',
    category: 'Kotas',
    price: 25,
    description: 'Vienna, crispy chips, lettuce, and polony.',
    badge: 'Kota classic',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    alt: 'A hearty stacked sandwich with fresh toppings'
  },
  {
    id: 'vienna-cheese-kota',
    name: 'Vienna, Chips & Cheese Kota',
    category: 'Kotas',
    price: 30,
    description: 'Vienna, crispy chips, lettuce, polony, and cheese.',
    badge: 'Cheesy favorite',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=700&q=80',
    alt: 'A toasted stacked sandwich filled with cheese'
  },
  {
    id: 'russian-kota',
    name: 'Russian & Chips Kota',
    category: 'Kotas',
    price: 37,
    description: 'Russian, chips, lettuce, egg, and cheese.',
    badge: 'Loaded up',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    alt: 'A stacked burger with cheese and fresh toppings'
  },
  {
    id: 'russian-pattie-kota',
    name: 'Russian & Pattie Kota',
    category: 'Kotas',
    price: 45,
    description: 'Russian, pattie, chips, lettuce, egg, and cheese.',
    badge: 'Kasi favorite',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=700&q=80',
    alt: 'A generously filled stacked sandwich'
  },
  {
    id: 'double-pattie-russian-kota',
    name: 'Double Pattie Russian & Chips Kota',
    category: 'Kotas',
    price: 60,
    description: 'Russian, two patties, egg, chips, and cheese.',
    badge: 'Signature stack',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    alt: 'A tall stacked sandwich with a hearty filling'
  }
];

const formatPrice = (amount) => `R${amount}`;
const whatsappNumber = '27833682258';
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;
const generalOrderMessage = "Hi Griffith's Kasi Foods, I'd like to place an order.";

const state = {
  activeCategory: 'All',
  searchTerm: '',
  cart: new Map()
};

const categoryFilters = document.getElementById('categoryFilters');
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const cartCount = document.getElementById('cartCount');
const drawerCartCount = document.getElementById('drawerCartCount');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');

function renderCategoryFilters() {
  const categories = ['All', ...new Set(products.map((product) => product.category))];
  categoryFilters.replaceChildren();

  categories.forEach((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-button';
    button.textContent = category;
    button.setAttribute('aria-pressed', String(category === state.activeCategory));
    if (category === state.activeCategory) button.classList.add('active');

    button.addEventListener('click', () => {
      state.activeCategory = category;
      renderCategoryFilters();
      renderProducts();
    });

    categoryFilters.appendChild(button);
  });
}

function renderProducts() {
  const query = state.searchTerm.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = state.activeCategory === 'All' || product.category === state.activeCategory;
    const matchesQuery = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  productGrid.replaceChildren();

  if (!visibleProducts.length) {
    const emptyState = document.createElement('p');
    emptyState.className = 'empty-products';
    emptyState.textContent = 'No kotas found. Try another search.';
    productGrid.appendChild(emptyState);
    return;
  }

  visibleProducts.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'product-image-wrap';

    const image = document.createElement('img');
    image.className = 'product-image';
    image.src = product.image;
    image.alt = product.alt;
    image.loading = 'lazy';
    imageWrap.appendChild(image);

    const badge = document.createElement('span');
    badge.className = 'product-badge';
    badge.textContent = product.badge;
    imageWrap.appendChild(badge);

    const info = document.createElement('div');
    info.className = 'product-info';

    const category = document.createElement('p');
    category.className = 'product-category';
    category.textContent = product.category;

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;

    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = product.description;

    const footer = document.createElement('div');
    footer.className = 'product-footer';

    const price = document.createElement('span');
    price.className = 'product-price';
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'add-button';
    addButton.textContent = '+';
    addButton.setAttribute('aria-label', `Add ${product.name} to bag`);
    addButton.addEventListener('click', () => addToCart(product.id));

    footer.append(price, addButton);
    info.append(category, name, description, footer);
    card.append(imageWrap, info);
    productGrid.appendChild(card);
  });
}

function addToCart(productId) {
  state.cart.set(productId, (state.cart.get(productId) || 0) + 1);
  renderCart();
}

function changeQuantity(productId, change) {
  const quantity = (state.cart.get(productId) || 0) + change;
  if (quantity <= 0) {
    state.cart.delete(productId);
  } else {
    state.cart.set(productId, quantity);
  }
  renderCart();
}

function renderCart() {
  const totalQuantity = [...state.cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = products.reduce((sum, product) => {
    return sum + product.price * (state.cart.get(product.id) || 0);
  }, 0);
  const orderLines = products
    .map((product) => {
      const quantity = state.cart.get(product.id) || 0;
      return quantity ? `${quantity} x ${product.name} - ${formatPrice(product.price * quantity)}` : '';
    })
    .filter(Boolean);
  const orderMessage = [
    "Hi Griffith's Kasi Foods, I'd like to place this order:",
    ...orderLines,
    `Subtotal: ${formatPrice(subtotal)}`,
    'Please confirm availability and delivery.'
  ].join('\n');

  cartCount.textContent = String(totalQuantity);
  cartCount.setAttribute('aria-label', `${totalQuantity} items in bag`);
  drawerCartCount.textContent = `(${totalQuantity})`;
  cartTotal.textContent = formatPrice(subtotal);
  const isEmpty = totalQuantity === 0;
  checkoutButton.classList.toggle('is-disabled', isEmpty);
  checkoutButton.setAttribute('aria-disabled', String(isEmpty));
  checkoutButton.tabIndex = isEmpty ? -1 : 0;
  checkoutButton.href = isEmpty
    ? whatsappBaseUrl
    : `${whatsappBaseUrl}?text=${encodeURIComponent(orderMessage)}`;
  cartItems.replaceChildren();

  if (totalQuantity === 0) {
    const empty = document.createElement('p');
    empty.className = 'cart-empty';
    empty.textContent = 'Your bag is empty. Add a kota to get started!';
    cartItems.appendChild(empty);
    return;
  }

  products.forEach((product) => {
    const quantity = state.cart.get(product.id) || 0;
    if (!quantity) return;

    const line = document.createElement('div');
    line.className = 'cart-line';

    const details = document.createElement('div');
    const name = document.createElement('p');
    name.className = 'cart-line-name';
    name.textContent = product.name;
    const price = document.createElement('span');
    price.className = 'cart-line-price';
    price.textContent = formatPrice(product.price * quantity);
    details.append(name, price);

    const controls = document.createElement('div');
    controls.className = 'quantity-controls';

    const decrement = document.createElement('button');
    decrement.type = 'button';
    decrement.textContent = '−';
    decrement.setAttribute('aria-label', `Remove one ${product.name}`);
    decrement.addEventListener('click', () => changeQuantity(product.id, -1));

    const quantityLabel = document.createElement('span');
    quantityLabel.textContent = String(quantity);

    const increment = document.createElement('button');
    increment.type = 'button';
    increment.textContent = '+';
    increment.setAttribute('aria-label', `Add one ${product.name}`);
    increment.addEventListener('click', () => changeQuantity(product.id, 1));

    controls.append(decrement, quantityLabel, increment);
    line.append(details, controls);
    cartItems.appendChild(line);
  });
}

function openCart() {
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('closeCartButton').focus();
}

function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
  cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  document.getElementById('openCartButton').focus();
}

document.getElementById('openCartButton').addEventListener('click', openCart);
document.getElementById('closeCartButton').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

document.querySelectorAll('.whatsapp-order-link').forEach((link) => {
  link.href = `${whatsappBaseUrl}?text=${encodeURIComponent(generalOrderMessage)}`;
});

searchInput.addEventListener('input', () => {
  state.searchTerm = searchInput.value;
  renderProducts();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !cartDrawer.hidden) closeCart();
});

renderCategoryFilters();
renderProducts();
renderCart();
