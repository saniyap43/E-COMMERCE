import { useMemo, useState } from "react";
import kurtaImage from "./assets/floral.jpeg";
import lipstickImage from "./assets/lips.jpeg";
import earbudsImage from "./assets/wireless.jpeg";
import bedsheetImage from "./assets/bedsheet-set.webp";
import shirtImage from "./assets/casual-shirt.jpeg";
import backpackImage from "./assets/kids backpack.jpeg";

const stories = [
  "Women Wear",
  "Men",
  "Beauty",
  "Home",
  "Jewellery",
  "Electronics",
  "Kids",
];

const promoCards = [
  {
    title: "Lowest Price Deals",
    subtitle: "Free delivery on first order",
    tone: "rose",
  },
  {
    title: "Reseller Bonus",
    subtitle: "Earn more on trending catalog picks",
    tone: "gold",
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
    image: backpackImage,
  },
];

const tabs = ["Home", "Categories", "Mall", "Cart", "Profile"];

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
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("UPI");
  const [paymentStatus, setPaymentStatus] = useState("idle");

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === "All" || product.category === activeCategory;
      const searchMatch = `${product.title} ${product.category}`
        .toLowerCase()
        .includes(query.toLowerCase());

      return categoryMatch && searchMatch;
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
    <div className="app-shell">
      <header className="mobile-header">
        <div className="brand-row">
          <div>
            <p className="tiny-label">Marketplace demo</p>
            <h1>Meesho Style Store</h1>
          </div>
          <div className="cart-pill">
            Cart
            <span>{cartCount}</span>
          </div>
        </div>

        <label className="search-box">
          <span className="search-icon">⌕</span>
          <input
            type="search"
            placeholder="Search by keyword or category"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="story-row">
          <button
            type="button"
            className={`story-chip ${activeCategory === "All" ? "active" : ""}`}
            onClick={() => setActiveCategory("All")}
          >
            All
          </button>
          {stories.map((story) => (
            <button
              key={story}
              type="button"
              className={`story-chip ${activeCategory === story ? "active" : ""}`}
              onClick={() => setActiveCategory(story)}
            >
              {story}
            </button>
          ))}
        </div>
      </header>

      <main className="content">
        <section className="hero-banner">
          <div>
            <p className="tiny-label">Mega savings</p>
            <h2>Daily deals from 99 rupees</h2>
            <p>
              Discover trending fashion, beauty, home finds, and reseller-friendly
              bundles in a familiar mobile marketplace layout.
            </p>
          </div>
          <button type="button" className="hero-button">
            Shop Deals
          </button>
        </section>

        <section className="promo-grid">
          {promoCards.map((card) => (
            <article key={card.title} className={`promo-card ${card.tone}`}>
              <p className="tiny-label">Offer zone</p>
              <h3>{card.title}</h3>
              <span>{card.subtitle}</span>
            </article>
          ))}
        </section>

        <section className="section-header">
          <div>
            <p className="tiny-label">For you</p>
            <h2>Popular products</h2>
          </div>
          <div className="summary-pill">{visibleProducts.length} items</div>
        </section>

        <section className="product-grid">
          {visibleProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-art">
                <img src={product.image} alt={product.title} className="product-image" />
                <span>{product.badge}</span>
              </div>
              <div className="product-body">
                <h3>{product.title}</h3>
                <p className="product-category">{product.category}</p>
                <div className="price-row">
                  <strong>{formatPrice(product.price)}</strong>
                  <span>{formatPrice(product.originalPrice)}</span>
                </div>
                <div className="rating-row">
                  <span className="rating-pill">{product.rating} ★</span>
                  <small>{product.reviews} reviews</small>
                </div>
                <p className="delivery-pill">{product.delivery}</p>
                <button
                  type="button"
                  className="add-cart-button"
                  onClick={() => addToCart(product.id)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </section>

        {!visibleProducts.length && (
          <section className="empty-state">
            <h3>No results found</h3>
            <p>Try a different keyword or switch to another category chip.</p>
          </section>
        )}
      </main>

      <aside className="floating-cart">
        <div>
          <p className="tiny-label">Cart summary</p>
          <strong>{cartCount} items</strong>
        </div>
        <div className="floating-cart-actions">
          <div className="floating-cart-total">{formatPrice(cartTotal)}</div>
          <button
            type="button"
            className="checkout-trigger"
            onClick={() => setIsCheckoutOpen(true)}
            disabled={!cartCount}
          >
            Checkout
          </button>
        </div>
      </aside>

      {isCheckoutOpen && (
        <div className="checkout-overlay" onClick={closeCheckout}>
          <section
            className="checkout-modal"
            onClick={(event) => event.stopPropagation()}
            aria-label="Fake payment modal"
          >
            {paymentStatus === "success" ? (
              <div className="payment-success">
                <p className="tiny-label">Order placed</p>
                <h3>Fake payment successful</h3>
                <p>
                  Paid via {selectedPayment}. This is a demo checkout, so no real
                  transaction was made.
                </p>
                <button type="button" className="hero-button" onClick={closeCheckout}>
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-header">
                  <div>
                    <p className="tiny-label">Demo checkout</p>
                    <h3>Choose a payment method</h3>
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
                    <span>Total</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>
                  <div className="summary-line">
                    <span>Payment</span>
                    <strong>{selectedPayment}</strong>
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
        {tabs.map((tab) => (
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
