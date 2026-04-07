const products = [
  {
    id: 1,
    name: "Aurora Lamp",
    category: "Home",
    price: 129,
    badge: "Brass Glow",
    description: "Warm ambient lamp with a touch dimmer and a sculpted silhouette.",
  },
  {
    id: 2,
    name: "Summit Bottle",
    category: "Outdoors",
    price: 48,
    badge: "18h Cold",
    description: "Powder-coated steel bottle built for long commutes and day hikes.",
  },
  {
    id: 3,
    name: "Canvas Weekender",
    category: "Travel",
    price: 145,
    badge: "Carry-On Ready",
    description: "Structured overnight bag with leather straps and hidden inner pockets.",
  },
  {
    id: 4,
    name: "Field Journal",
    category: "Desk",
    price: 32,
    badge: "Recycled Paper",
    description: "Thread-bound notebook made for sketches, plans, and daily notes.",
  },
  {
    id: 5,
    name: "Moss Throw",
    category: "Home",
    price: 86,
    badge: "Soft Knit",
    description: "Textured cotton throw designed to add warmth without heavy bulk.",
  },
  {
    id: 6,
    name: "Trail Speaker",
    category: "Outdoors",
    price: 118,
    badge: "Water Resistant",
    description: "Portable speaker with a fabric wrap, deep bass, and 14-hour battery.",
  },
];

const state = {
  activeCategory: "All",
  searchTerm: "",
  maxPrice: 250,
  cart: [],
};

const elements = {
  productGrid: document.querySelector("#product-grid"),
  categoryFilters: document.querySelector("#category-filters"),
  searchInput: document.querySelector("#search-input"),
  priceRange: document.querySelector("#price-range"),
  priceValue: document.querySelector("#price-value"),
  cartDrawer: document.querySelector("#cart-drawer"),
  cartItems: document.querySelector("#cart-items"),
  cartSubtotal: document.querySelector("#cart-subtotal"),
  cartCount: document.querySelector("#cart-count"),
  overlay: document.querySelector("#overlay"),
  openCart: document.querySelector("#open-cart"),
  closeCart: document.querySelector("#close-cart"),
};

const categories = ["All", ...new Set(products.map((product) => product.category))];

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getVisibleProducts() {
  return products.filter((product) => {
    const matchesCategory =
      state.activeCategory === "All" || product.category === state.activeCategory;
    const matchesPrice = product.price <= state.maxPrice;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    const matchesSearch = searchable.includes(state.searchTerm.toLowerCase());

    return matchesCategory && matchesPrice && matchesSearch;
  });
}

function renderFilters() {
  elements.categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button
          class="chip ${category === state.activeCategory ? "active" : ""}"
          type="button"
          data-category="${category}"
        >
          ${category}
        </button>
      `
    )
    .join("");
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();

  if (!visibleProducts.length) {
    elements.productGrid.innerHTML = `
      <div class="empty-state">
        <div>
          <h3>No matches yet</h3>
          <p class="empty-copy">Try a different search term or raise the price range to explore more products.</p>
        </div>
      </div>
    `;
    return;
  }

  elements.productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image">${product.badge}</div>
          <div class="product-meta">
            <div>
              <p class="eyebrow">${product.category}</p>
              <h3>${product.name}</h3>
            </div>
            <strong class="product-price">${formatPrice(product.price)}</strong>
          </div>
          <p>${product.description}</p>
          <button class="add-button" type="button" data-product-id="${product.id}">
            Add to cart
          </button>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  if (!state.cart.length) {
    elements.cartItems.innerHTML = `
      <div class="empty-state">
        <div>
          <h3>Your cart is empty</h3>
          <p class="empty-copy">Add a few pieces from the storefront and they will appear here instantly.</p>
        </div>
      </div>
    `;
  } else {
    elements.cartItems.innerHTML = state.cart
      .map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        const total = product.price * item.quantity;

        return `
          <article class="cart-item">
            <div class="cart-item-header">
              <div>
                <p class="eyebrow">${product.category}</p>
                <strong>${product.name}</strong>
              </div>
              <strong>${formatPrice(total)}</strong>
            </div>
            <p>${product.description}</p>
            <div class="cart-item-footer">
              <div class="quantity-control">
                <button type="button" data-action="decrease" data-product-id="${product.id}">-</button>
                <span>${item.quantity}</span>
                <button type="button" data-action="increase" data-product-id="${product.id}">+</button>
              </div>
              <button class="chip" type="button" data-action="remove" data-product-id="${product.id}">Remove</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const totalItems = state.cart.reduce((count, item) => count + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  elements.cartCount.textContent = totalItems;
  elements.cartSubtotal.textContent = formatPrice(subtotal);
}

function addToCart(productId) {
  const existingItem = state.cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ id: productId, quantity: 1 });
  }

  renderCart();
  openCart();
}

function updateQuantity(productId, action) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) {
    return;
  }

  if (action === "increase") {
    item.quantity += 1;
  }

  if (action === "decrease") {
    item.quantity -= 1;
  }

  if (action === "remove" || item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }

  renderCart();
}

function openCart() {
  elements.cartDrawer.classList.add("open");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
  elements.overlay.hidden = false;
}

function closeCart() {
  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  elements.overlay.hidden = true;
}

function syncControls() {
  elements.priceValue.textContent = formatPrice(state.maxPrice);
  elements.priceRange.value = state.maxPrice;
  elements.searchInput.value = state.searchTerm;
}

function bindEvents() {
  elements.categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }

    state.activeCategory = button.dataset.category;
    renderFilters();
    renderProducts();
  });

  elements.productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-id]");
    if (!button) {
      return;
    }

    addToCart(Number(button.dataset.productId));
  });

  elements.cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product-id]");
    if (!button) {
      return;
    }

    updateQuantity(Number(button.dataset.productId), button.dataset.action);
  });

  elements.searchInput.addEventListener("input", (event) => {
    state.searchTerm = event.target.value.trim();
    renderProducts();
  });

  elements.priceRange.addEventListener("input", (event) => {
    state.maxPrice = Number(event.target.value);
    syncControls();
    renderProducts();
  });

  elements.openCart.addEventListener("click", openCart);
  elements.closeCart.addEventListener("click", closeCart);
  elements.overlay.addEventListener("click", closeCart);
}

function init() {
  renderFilters();
  syncControls();
  renderProducts();
  renderCart();
  bindEvents();
}

init();
