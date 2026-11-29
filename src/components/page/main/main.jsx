import "@google/model-viewer"
import { Link } from "react-router"
import { products } from "./../../../data/data"
import "./style/main.css"

export default function Main() {
  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)

  const categories = [...new Set(products.map((item) => item.category))].slice(
    0,
    4,
  )

  const categoryDescriptions = {
    Смартфоны: "Mobile technology",
    Ноутбуки: "Power your ideas",
    Наушники: "Sound without limits",
    Периферия: "Precision in every detail",
    Мониторы: "A wider perspective",
    Планшеты: "Create without limits",
    "Умные часы": "Made for your rhythm",
    Фотоаппараты: "Capture everything",
    Колонки: "Sound in every space",
  }

  return (
    <main className="home-page" id="top">
      <section className="hero-section">
        <div className="hero-grain" />

        <div className="hero-topline">
          <span>UA® / DIGITAL STORE</span>
          <span>EST. 2026</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <i />
              THE NEXT GENERATION
            </span>

            <h1>
              Technology.
              <br />
              <span>Without</span>
              <br />
              limits.
            </h1>

            <p className="hero-description">
              Discover products designed to move you forward.
            </p>

            <div className="hero-buttons">
              <Link to="/catalog" className="hero-primary-button">
                Explore collection <span>↗</span>
              </Link>

              <a href="#categories" className="hero-secondary-button">
                Discover more
              </a>
            </div>

            <div className="hero-location">
              <span>⌖</span>
              ORSK, RUSSIA
            </div>
          </div>

          <div className="hero-product-scene">
            <div className="scene-orbit orbit-one" />
            <div className="scene-orbit orbit-two" />
            <div className="scene-orbit orbit-three" />
            <div className="scene-glow" />

            <div className="scene-top-label">
              <span>PRODUCT / 001</span>
              <span>INTERACTIVE 3D</span>
            </div>

            <model-viewer
              className="iphone-model"
              src="/models/apple_iphone_15_pro_max_black.glb"
              alt="iPhone 15 Pro Max 3D model"
              camera-controls
              auto-rotate
              rotation-per-second="18deg"
              shadow-intensity="1"
              exposure="1"
              environment-image="neutral"
              interaction-prompt="auto"
              camera-orbit="0deg 75deg 3m"
            />

            <div className="scene-product-name">
              <span>THE FEATURED DEVICE</span>
              <strong>iPhone 15 Pro Max</strong>
            </div>

            <span className="scene-index">01 / 03</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DESIGNED FOR WHAT'S NEXT</span>
          <a href="#categories">SCROLL TO EXPLORE ↓</a>
        </div>
      </section>

      <section className="store-stats">
        <div className="stat-item">
          <strong>{products.length.toString().padStart(2, "0")}+</strong>
          <span>Products</span>
        </div>

        <div className="stat-item">
          <strong>{categories.length.toString().padStart(2, "0")}</strong>
          <span>Categories</span>
        </div>

        <div className="stat-item">
          <strong>360°</strong>
          <span>Interactive view</span>
        </div>

        <div className="stat-item">
          <strong>UA®</strong>
          <span>Technology store</span>
        </div>
      </section>

      <section className="home-categories" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-overline">01 — EXPLORE</span>
            <h2>Find your next.</h2>
            <p>Made for every part of your life.</p>
          </div>

          <Link to="/catalog" className="section-all-link">
            View all <span>↗</span>
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link to="/catalog" className="category-card" key={category}>
              <div className="category-top">
                <span>0{index + 1} / CATEGORY</span>
                <span className="category-arrow">↗</span>
              </div>

              <div className="category-bottom">
                <h3>{category}</h3>
                <p>{categoryDescriptions[category] || "Made for you"}</p>
              </div>

              <span className="category-decoration">UA</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-featured">
        <div className="section-heading">
          <div>
            <span className="section-overline">02 — THE SELECTION</span>
            <h2>Worth your attention.</h2>
            <p>Selected by quality. Made to inspire.</p>
          </div>

          <Link to="/catalog" className="section-all-link">
            All products <span>↗</span>
          </Link>
        </div>

        <div className="featured-grid">
          {featuredProducts.map((item, index) => (
            <article className="featured-card" key={item.id}>
              <div className="featured-image">
                <span className="featured-number">0{index + 1}</span>

                <img src={item.image} alt={item.name} loading="lazy" />

                <div
                  className={`featured-stock ${
                    item.inStock ? "stock-yes" : "stock-no"
                  }`}
                >
                  <span />
                  {item.inStock ? "Available" : "Out of stock"}
                </div>

                <Link
                  to="/catalog"
                  className="featured-image-link"
                  aria-label="Open catalog"
                >
                  ↗
                </Link>
              </div>

              <div className="featured-details">
                <div className="featured-meta">
                  <span>{item.category}</span>
                  <span className="featured-rating">★ {item.rating}</span>
                </div>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="featured-footer">
                  <div className="featured-price">
                    <span>PRICE</span>
                    <strong>{item.price.toLocaleString("ru-RU")} ₽</strong>
                  </div>

                  <Link to="/catalog">
                    Discover <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-banner">
        <div className="editorial-content">
          <span className="section-overline">UA® — OUR PHILOSOPHY</span>

          <h2>
            Less ordinary.
            <br />
            <span>More extraordinary.</span>
          </h2>

          <p>
            Technology is not just what you use. It's what you can do with it.
          </p>

          <Link to="/catalog" className="editorial-button">
            Find your device <span>↗</span>
          </Link>
        </div>

        <div className="editorial-mark">
          UA<span>®</span>
        </div>

        <span className="editorial-index">03 / 03</span>
      </section>

      <section className="home-location-section" id="location">
        <div className="location-content">
          <span className="section-overline">03 — FIND US</span>

          <h2>
            Close to
            <br />
            <span>your world.</span>
          </h2>

          <p>UA Store is based in Orsk, Orenburg region.</p>

          <div className="location-address">
            <span className="location-pin">⌖</span>

            <div>
              <span>LOCATION</span>
              <strong>Orsk, Russia</strong>
            </div>
          </div>

          <a
            href="https://yandex.ru/maps/?text=Орск"
            target="_blank"
            rel="noreferrer"
            className="location-button"
          >
            Open maps <span>↗</span>
          </a>

          <span className="location-note">
            Map shows the city, not a physical store address.
          </span>
        </div>

        <div className="location-map-wrapper">
          <div className="map-topline">
            <span>LOCATION / ORSK</span>
            <span>RUSSIA</span>
          </div>

          <div className="location-map">
            <iframe
              title="Map of Orsk"
              src="https://yandex.ru/map-widget/v1/?mode=search&text=%D0%9E%D1%80%D1%81%D0%BA&z=11"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="map-bottomline">
            <span>UA® STORE</span>
            <span>51° N / 58° E</span>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="footer-main">
          <Link to="/" className="footer-brand">
            <span className="footer-symbol">UA</span>
            <span>UA® STORE</span>
          </Link>

          <p>Technology. Without limits.</p>
          <span className="footer-city">ORSK, RUSSIA</span>
        </div>

        <div className="footer-navigation">
          <div className="footer-column">
            <span>EXPLORE</span>
            <Link to="/">Home</Link>
            <Link to="/catalog">Catalog</Link>
            <Link to="/cart">Cart</Link>
          </div>

          <div className="footer-column">
            <span>ABOUT</span>
            <Link to="/about">About us</Link>
            <a href="#location">Location</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} UA® STORE</span>
          <a href="#top">BACK TO TOP ↑</a>
          <span>DESIGNED FOR WHAT'S NEXT.</span>
        </div>
      </footer>
    </main>
  )
}
