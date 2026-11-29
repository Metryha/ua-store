import { useEffect, useState } from "react"
import { products } from "./../../../data/data"
import "./style/catalog.css"

export default function Catalog() {
  const [search, setSearch] = useState("")
  const [isModal, setisModal] = useState(false)
  const [IsStoke, setIsStoke] = useState(false)
  const [sorting, setSorting] = useState("default")
  const [Cart, setCart] = useState(() => {
    const localCartID = localStorage.getItem("IdCart")
    return localCartID !== null ? JSON.parse(localCartID) : []
  })
  const SearchProducts = products.filter((item) => {
    return item.name.trim().toLowerCase().includes(search.trim().toLowerCase())
  })
  useEffect(() => {
    localStorage.setItem("IdCart", JSON.stringify(Cart))
  }, [Cart])
  const LocalLogged = localStorage.getItem("user")
  const user = LocalLogged !== null ? JSON.parse(LocalLogged) : null
  const filterButton = () => {
    let FilterProducts = SearchProducts
    if (IsStoke) {
      FilterProducts = FilterProducts.filter((item) => {
        return item.inStock === true
      })
    } else {
      FilterProducts = SearchProducts
    }
    if (sorting === "cheap") {
      FilterProducts = [...FilterProducts].sort((a, b) => a.price - b.price)
    } else if (sorting === "rating") {
      FilterProducts = [...FilterProducts].sort((a, b) => b.rating - a.rating)
    } else if (sorting === "expensive") {
      FilterProducts = [...FilterProducts].sort((a, b) => b.price - a.price)
    }
    return FilterProducts
  }
  const defaultFilter = () => {
    setSorting("default")
    setIsStoke(false)
  }
  const filteredProducts = filterButton()
  const getPay = (id) => {
    if (!user) {
      return alert("Сначала зарегистрируйтесь")
    }
    if (!user.isLogged) {
      return alert("Сначала войдите в аккаунт")
    }
    setCart((prev) => {
      const product = prev.find((item) => item.id === id)
      if (product) {
        return prev.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              qnt: item.qnt + 1,
            }
          } else {
            return {
              ...item,
            }
          }
        })
      }
      return [...prev, { id, qnt: 1 }]
    })
    alert("Товар успешно был добавлен в корзину")
  }
  return (
    <main className="catalog-page">
      <div className="catalog-search">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          type="text"
          placeholder="Найти товар..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setSearch("")}
            aria-label="Очистить поиск"
          >
            ×
          </button>
        )}
        <button onClick={() => setisModal((prev) => !prev)}>Фильтры</button>
      </div>

      <section className="catalog-products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <article className="product-card" key={item.id}>
              <div className="product-image">
                <img src={item.image} alt={item.name} />

                <span
                  className={`product-stock ${
                    item.inStock ? "available" : "unavailable"
                  }`}
                >
                  <span className="stock-dot"></span>
                  {item.inStock ? "В наличии" : "Нет в наличии"}
                </span>
              </div>

              <div className="product-info">
                <span className="product-category">{item.category}</span>

                <h2>{item.name}</h2>

                <p className="product-description">{item.description}</p>

                <div className="product-rating">
                  <span>★</span> {item.rating}
                </div>

                <div className="product-bottom">
                  <span className="product-price">
                    {item.price.toLocaleString("ru-RU")} ₽
                  </span>

                  <button
                    className="product-buy"
                    type="button"
                    disabled={!item.inStock}
                    onClick={() => getPay(item.id)}
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="catalog-empty">
            <h2>Товары не найдены</h2>
            <p>Попробуй изменить поисковый запрос или фильтры.</p>
          </div>
        )}
      </section>
      {isModal && (
        <section className="modal-filter">
          <div className="filter-header">
            <h3>Фильтры</h3>

            <button
              type="button"
              className="filter-close"
              onClick={() => setisModal(false)}
            >
              ×
            </button>
          </div>

          <div className="filter-group">
            <h4>Сортировка</h4>
            <label className="filter-option">
              <input
                type="radio"
                name="sorting"
                checked={sorting === "cheap"}
                onChange={() => setSorting("cheap")}
              />
              Сначала дешевле
            </label>

            <label className="filter-option">
              <input
                type="radio"
                name="sorting"
                checked={sorting === "expensive"}
                onChange={() => setSorting("expensive")}
              />
              Сначала дороже
            </label>

            <label className="filter-option">
              <input
                type="radio"
                name="sorting"
                checked={sorting === "rating"}
                onChange={() => setSorting("rating")}
              />
              По рейтингу
            </label>
          </div>

          <div className="filter-divider"></div>

          <div className="filter-group">
            <h4>Наличие</h4>

            <label className="filter-option">
              <input
                type="checkbox"
                checked={IsStoke}
                onChange={(e) => {
                  setIsStoke(e.target.checked)
                }}
              />
              Только товары в наличии
            </label>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="filter-reset"
              onClick={defaultFilter}
            >
              Сбросить
            </button>

            <button
              type="button"
              className="filter-apply"
              onClick={() => setisModal(false)}
            >
              Применить
            </button>
          </div>
        </section>
      )}
    </main>
  )
}
