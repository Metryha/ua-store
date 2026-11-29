import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { products } from "./../../../data/data"
import "./style/cart.css"

export default function Cart() {
  const [IdCart, setIdCart] = useState(() => {
    const localId = localStorage.getItem("IdCart")
    return localId !== null ? JSON.parse(localId) : []
  })

  const LocalLogged = localStorage.getItem("user")
  const user = LocalLogged !== null ? JSON.parse(LocalLogged) : null

  const navigate = useNavigate()
  const hasUser = user !== null
  const isLogged = user?.isLogged === true
  useEffect(() => {
    if (!hasUser) {
      alert("Сначала зарегистрируйтесь")
      navigate("/register")
      return
    }

    if (!isLogged) {
      alert("Сначала войдите в аккаунт")
      navigate("/login")
    }
  }, [hasUser, isLogged, navigate])
  useEffect(() => {
    localStorage.setItem("IdCart", JSON.stringify(IdCart))
  }, [IdCart])

  // Получение полной информации о товарах
  let CartProducts = products.filter((item) =>
    IdCart.some((cartItem) => cartItem.id === item.id),
  )
  const deleteCart = (id) => {
    setIdCart((prev) => prev.filter((item) => item.id !== id))
  }
  return (
    <>
      {IdCart.length === 0 ? (
        <div className="empty-cart">
          <h1>К сожалению, в корзине пусто</h1>
          <p>Добавь товары из каталога, чтобы оформить заказ.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-content">
            <div className="cart-header">
              <div>
                <span className="cart-label">UA STORE</span>
                <h1>Корзина</h1>
                <p>Ваши выбранные товары</p>
              </div>

              <span className="cart-count">{IdCart.length} товара</span>
            </div>

            <div className="cart-list">
              {CartProducts.map((item) => {
                const cartItem = IdCart.find(
                  (cartItem) => cartItem.id === item.id,
                )

                return (
                  <article className="cart-item" key={item.id}>
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="cart-item-info">
                      <span className="cart-item-category">
                        {item.category}
                      </span>
                      <span>Количество: {cartItem?.qnt ?? 1}</span>
                      <h2>{item.name}</h2>
                    </div>

                    <div className="cart-item-actions">
                      <span className="cart-item-price">
                        {item.price.toLocaleString("ru-RU")} ₽
                      </span>

                      <button
                        onClick={() => deleteCart(item.id)}
                        className="cart-remove"
                        type="button"
                      >
                        Удалить
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          <aside className="cart-summary">
            <h2>Ваш заказ</h2>

            <div className="summary-row">
              <span>Товары</span>
              <span>{CartProducts.length} шт.</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Итого</span>
              <strong>
                {CartProducts.reduce((acc, item) => {
                  const cartItem = IdCart.find(
                    (cartItem) => cartItem.id === item.id,
                  )
                  return acc + item.price * (cartItem?.qnt ?? 1)
                }, 0).toLocaleString("ru-RU")}{" "}
                ₽
              </strong>
            </div>

            <button className="cart-checkout" type="button">
              Перейти к оформлению
            </button>

            <p className="cart-summary-note">
              Стоимость заказа будет рассчитана при оформлении
            </p>
          </aside>
        </div>
      )}
    </>
  )
}
