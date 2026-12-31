
import React, { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Classic White Sneakers",
    category: "Shoes",
    price: 4500,
    oldPrice: 5500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Premium Handbag",
    category: "Accessories",
    price: 3500,
    oldPrice: 4200,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    tag: "Popular"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 6500,
    oldPrice: 7500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    tag: "New"
  },
  {
    id: 4,
    name: "Stylish Wrist Watch",
    category: "Accessories",
    price: 5000,
    oldPrice: 6000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    tag: "Sale"
  },
  {
    id: 5,
    name: "Modern Sunglasses",
    category: "Accessories",
    price: 2200,
    oldPrice: 2800,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    tag: "Trending"
  },
  {
    id: 6,
    name: "Casual Sneakers",
    category: "Shoes",
    price: 4000,
    oldPrice: 4800,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    tag: "Popular"
  }
];

const categories = [
  { name: "All", icon: "✨" },
  { name: "Shoes", icon: "👟" },
  { name: "Accessories", icon: "👜" },
  { name: "Electronics", icon: "🎧" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  function addToCart(product) {
    setCart(previous => {
      const existing = previous.find(item => item.id === product.id);

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart(previous =>
      previous
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="website">

      {/* HEADER */}
      <header className="header">
        <a href="#home" className="logo">
          SHOP<span>ORA.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="header-actions">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <button
            className="cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">WELCOME TO SHOPORA</p>

          <h1>
            Discover Your
            <br />
            Perfect Style
          </h1>

          <p className="hero-description">
            Explore our latest collection of fashion,
            accessories and lifestyle products.
          </p>

          <a href="#products" className="shop-button">
            Shop Now →
          </a>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" id="categories">
        <div className="section-heading">
          <p>EXPLORE OUR COLLECTION</p>
          <h2>Shop By Category</h2>
        </div>

        <div className="categories">
          {categories.map(item => (
            <button
              key={item.name}
              className={
                category === item.name
                  ? "category active"
                  : "category"
              }
              onClick={() => setCategory(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section products-section" id="products">
        <div className="section-heading">
          <p>OUR COLLECTION</p>
          <h2>Featured Products</h2>
          <span>Find your favourite products at amazing prices.</span>
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">{product.tag}</span>
              </div>

              <div className="product-info">
                <p className="product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <div className="price">
                  <strong>Rs. {product.price.toLocaleString()}</strong>
                  <del>Rs. {product.oldPrice.toLocaleString()}</del>
                </div>

                <button
                  className="add-button"
                  onClick={() => addToCart(product)}
                >
                  + Add To Cart
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">No products found.</p>
        )}
      </section>

      {/* BEST SELLING */}
      <section className="best-banner">
        <div>
          <p>DON'T MISS OUT</p>
          <h2>Best Products. Best Prices.</h2>
          <span>Upgrade your lifestyle with Shopora.</span>
        </div>
        <a href="#products">Explore Collection →</a>
      </section>

      {/* SHOPPING CART */}
      {showCart && (
        <div className="cart-overlay">
          <div className="cart-panel">

            <div className="cart-heading">
              <h2>Your Shopping Cart</h2>
              <button onClick={() => setShowCart(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">
                Your cart is empty 🛒
              </p>
            ) : (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>Rs. {item.price.toLocaleString()}</p>

                      <div className="quantity">
                        <button
                          onClick={() => changeQuantity(item.id, -1)}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => changeQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <h3>Total:</h3>
                  <h3>Rs. {total.toLocaleString()}</h3>
                </div>

                <button
                  className="checkout-button"
                  onClick={() =>
                    alert("Checkout functionality will be added next!")
                  }
                >
                  Proceed to Checkout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer id="footer">
        <div className="footer-content">
          <div>
            <a href="#home" className="logo">
              SHOP<span>ORA.</span>
            </a>
            <p>Your style, your choice, your shopping destination.</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#categories">Categories</a>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>Email: support@shopora.com</p>
            <p>Phone: +92 300 1234567</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 Shopora. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default App;
