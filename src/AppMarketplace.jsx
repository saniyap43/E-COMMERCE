import { useMemo, useState } from "react";
import kurtaImage from "./assets/floral.jpeg";
import lipstickImage from "./assets/lips.jpeg";
import earbudsImage from "./assets/wireless.jpeg";
import bedsheetImage from "./assets/bedsheet-set.webp";
import shirtImage from "./assets/casual-shirt.jpeg";
import backpackImage from "./assets/kids backpack.jpeg";

const quickCategories = [
  { name: "All", icon: "◎" },
  { name: "Women Wear", icon: "👗" },
  { name: "Men", icon: "👔" },
  { name: "Beauty", icon: "💄" },
  { name: "Home", icon: "🛏" },
  { name: "Electronics", icon: "🎧" },
  { name: "Kids", icon: "🎒" },
];

const shortcuts = [
  { title: "7 Days Return", subtitle: "Easy claims", tone: "soft" },
  { title: "Free Delivery", subtitle: "On top picks", tone: "rose" },
  { title: "Lowest Prices", subtitle: "Trending now", tone: "gold" },
  { title: "Cash on Delivery", subtitle: "Available", tone: "soft" },
];

const banners = [
  {
    title: "Mega Blockbuster Sale",
    subtitle: "Up to 80% off on fashion, home, and beauty",
    cta: "Shop now",
  },
  {
    title: "Reseller Special Margin",
    subtitle: "Share products and keep your extra profit",
    cta: "Start earning",
  },
];

const products = [
  {
    id: 1,
    title: "Floral Kurta Set",
    category: "Women Wear",
    price: 699,
    originalPrice: 1299,
    rating: 4.3,
    reviews: 1821,
    badge: "Best Seller",
    delivery: "Free Delivery",
    stock: "Only few left",
    image: kurtaImage,
  },
  {
    id: 2,
    title: "Matte Lipstick Combo",
    category: "Beauty",
    price: 249,
    originalPrice: 499,
    rating: 4.1,
    reviews: 940,
    badge: "New Launch",
    delivery: "Delivery in 3 days",
    stock: "Hot deal",
    image: lipstickImage,
  },
  {
    id: 3,
    title: "Wireless Earbuds",
    category: "Electronics",
    price: 899,
    originalPrice: 1899,
    rating: 4.0,
    reviews: 413,
    badge: "Limited Deal",
    delivery: "Free Delivery",
    stock: "Fast selling",
    image: earbudsImage,
  },
  {
    id: 4,
    title: "Cotton Bedsheet Set",
    category: "Home",
    price: 579,
    originalPrice: 999,
    rating: 4.4,
    reviews: 1572,
    badge: "Top Rated",
    delivery: "Cash on Delivery",
    stock: "Bestseller in Home",
    image: bedsheetImage,
  },
  {
    id: 5,
    title: "Men's Casual Shirt",
    category: "Men",
    price: 449,
    originalPrice: 899,
    rating: 4.2,
    reviews: 1224,
    badge: "Trending",
    delivery: "Free Delivery",
    stock: "Limited stock",
    image: shirtImage,
  },
  {
    id: 6,
    title: "Kids Backpack",
    category: "Kids",
    price: 399,
    originalPrice: 749,
    rating: 4.5,
    reviews: 718,
    badge: "School Pick",
    delivery: "Delivery in 2 days",
    stock: "Popular choice",
    image: backpackImage,
  },
];

const bottomTabs = ["Home", "Categories", "Orders", "Cart", "Profile"];

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [liked, setLiked] = useState([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("UPI");
  const [paymentStatus, setPaymentStatus] = useState("idle");

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = `${product.title} ${product.category} ${product.badge}`
        .toLowerCase()
        .includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return total + product.price * item.quantity;
  }, 0);

  function addToCart(productId) {
    setCart((current) => {
      const existing = current.find((item) => item.id === productId);
      if (existing) {
        return current.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...current, { id: productId, quantity: 1 }];
    });
  }

  function toggleWishlist(productId) {
    setLiked((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }

  function handleFakePayment() {
    if (!cartCount) {
      return;
    }

    setPaymentStatus("processing");

    window.setTimeout(() => {
      setPaymentStatus("success");
      setCart([]);
    }, 1200);
  }

  function closeCheckout() {
    setIsCheckoutOpen(false);
    setPaymentStatus("idle");
  }

  return (
    <div className="marketplace-shell">
      <header className="marketplace-header">
        <div className="header-top">
          <div>
            <p className="tiny-label">Online marketplace demo</p>
            <h1>Budget shopping for every day</h1>
          </div>
          <button type="button" className="header-cart">
            Cart <span>{cartCount}</span>
          </button>
        </div>

        <label className="search-box">
          <span className="search-icon">⌕</span>
          <input
            type="search"
            placeholder="Search for products, brands and more"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="coupon-strip">
          <span>Free delivery on first order</span>
          <strong>Use code: HELLO99</strong>
        </div>

        <div className="category-strip">
          {quickCategories.map((category) => (
            <button
              key={category.name}
              type="button"
              className={`category-bubble ${
                activeCategory === category.name ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.name)}
            >
              <span>{category.icon}</span>
              <small>{category.name}</small>
            </button>
          ))}
        </div>
      </header>

      <main className="marketplace-content">
        <section className="hero-sale-card">
          <div>
            <p className="tiny-label">Deals of the day</p>
            <h2>Great quality. Low prices. Daily offers.</h2>
            <p>
              Browse a dense mobile-style feed with popular categories, wishlist
              saves, and instant add-to-cart shopping.
            </p>
          </div>
          <button type="button" className="primary-cta">
            Explore deals
          </button>
        </section>

        <section className="shortcut-grid">
          {shortcuts.map((tile) => (
            <article key={tile.title} className={`shortcut-card ${tile.tone}`}>
              <strong>{tile.title}</strong>
              <span>{tile.subtitle}</span>
            </article>
          ))}
        </section>

        <section className="banner-stack">
          {banners.map((banner) => (
            <article key={banner.title} className="promo-banner">
              <div>
                <p className="tiny-label">Special offer</p>
                <h3>{banner.title}</h3>
                <p>{banner.subtitle}</p>
              </div>
              <button type="button" className="secondary-cta">
                {banner.cta}
              </button>
            </article>
          ))}
        </section>

        <section className="feed-header">
          <div>
            <p className="tiny-label">Products for you</p>
            <h2>Lowest price store</h2>
          </div>
          <div className="feed-meta">{visibleProducts.length} items found</div>
        </section>

        <section className="product-feed">
          {visibleProducts.map((product) => {
            const discount = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );

            return (
              <article key={product.id} className="feed-card">
                <div className="feed-art">
                  <img src={product.image} alt={product.title} className="product-image" />
                  <button
                    type="button"
                    className={`wishlist-button ${
                      liked.includes(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Save to wishlist"
                  >
                    ♥
                  </button>
                  <span className="badge-pill">{product.badge}</span>
                </div>

                <div className="feed-body">
                  <h3>{product.title}</h3>
                  <p className="product-category">{product.category}</p>

                  <div className="price-row">
                    <strong>{formatPrice(product.price)}</strong>
                    <span>{formatPrice(product.originalPrice)}</span>
                    <em>{discount}% off</em>
                  </div>

                  <div className="rating-row">
                    <span className="rating-pill">{product.rating} ★</span>
                    <small>{product.reviews} Reviews</small>
                  </div>

                  <p className="delivery-pill">{product.delivery}</p>
                  <p className="stock-note">{product.stock}</p>

                  <button
                    type="button"
                    className="add-cart-button"
                    onClick={() => addToCart(product.id)}
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {!visibleProducts.length && (
          <section className="empty-state">
            <h3>No results found</h3>
            <p>Try a different keyword or tap another category above.</p>
          </section>
        )}
      </main>

      <aside className="sticky-cart-bar">
        <div>
          <p className="tiny-label">Cart total</p>
          <strong>{cartCount} items</strong>
        </div>
        <div className="sticky-cart-actions">
          <div className="sticky-cart-total">{formatPrice(cartTotal)}</div>
          <button
            type="button"
            className="checkout-trigger"
            onClick={() => setIsCheckoutOpen(true)}
            disabled={!cartCount}
          >
            Continue
          </button>
        </div>
      </aside>

      {isCheckoutOpen && (
        <div className="checkout-overlay" onClick={closeCheckout}>
          <section
            className="checkout-modal"
            onClick={(event) => event.stopPropagation()}
            aria-label="Demo payment modal"
          >
            {paymentStatus === "success" ? (
              <div className="payment-success">
                <p className="tiny-label">Order confirmed</p>
                <h3>Payment completed</h3>
                <p>
                  Paid with {selectedPayment}. This is a demo flow, so no real
                  transaction happened.
                </p>
                <button type="button" className="primary-cta" onClick={closeCheckout}>
                  Back to shopping
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-header">
                  <div>
                    <p className="tiny-label">Secure checkout</p>
                    <h3>Select payment mode</h3>
                  </div>
                  <button type="button" className="close-checkout" onClick={closeCheckout}>
                    ×
                  </button>
                </div>

                <div className="payment-methods">
                  {["UPI", "Card", "Cash on Delivery"].map((method) => (
                    <button
                      key={method}
                      type="button"
                      className={`payment-option ${
                        selectedPayment === method ? "active" : ""
                      }`}
                      onClick={() => setSelectedPayment(method)}
                    >
                      {method}
                    </button>
                  ))}
                </div>

                <div className="checkout-summary">
                  <div className="summary-line">
                    <span>Items</span>
                    <strong>{cartCount}</strong>
                  </div>
                  <div className="summary-line">
                    <span>Delivery</span>
                    <strong>Free</strong>
                  </div>
                  <div className="summary-line">
                    <span>Total</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="pay-now-button"
                  onClick={handleFakePayment}
                  disabled={!cartCount || paymentStatus === "processing"}
                >
                  {paymentStatus === "processing"
                    ? "Processing..."
                    : `Pay ${formatPrice(cartTotal)}`}
                </button>
              </>
            )}
          </section>
        </div>
      )}

      <nav className="bottom-nav" aria-label="Primary">
        {bottomTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`bottom-tab ${tab === "Home" ? "active" : ""}`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
