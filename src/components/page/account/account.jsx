import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import "./style/account.css"

export default function Account() {
  const [user, setUser] = useState(() => {
    const localUser = localStorage.getItem("user")
    return localUser !== null ? JSON.parse(localUser) : null
  })

  const [newEmail, setNewEmail] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    if (user == null || user?.isLogged === false) {
      navigate("/register")
    }
  }, [user, navigate])

  useEffect(() => {
    if (user !== null) {
      localStorage.setItem("user", JSON.stringify(user))
    }
  }, [user])

  const deleteAccount = () => {
    const confirmDelete = window.confirm(
      "Вы действительно хотите удалить аккаунт?",
    )

    if (!confirmDelete) return

    setUser(null)
    localStorage.removeItem("user")
  }

  const emailReset = (e) => {
    e.preventDefault()

    if (!newEmail.trim()) return

    setUser((prev) => ({
      ...prev,
      email: newEmail.trim(),
    }))

    setNewEmail("")
  }

  if (user == null || user.isLogged === false) {
    return null
  }

  return (
    <main className="account-page">
      <div className="account-container">
        <div className="account-heading">
          <div>
            <span className="account-eyebrow">UA STORE</span>
            <h1>Мой аккаунт</h1>
            <p>Управление личными данными и настройками профиля</p>
          </div>
        </div>

        <section className="account-card">
          <div className="account-section-heading">
            <div className="account-avatar">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="account-user-info">
              <h2>{user.name || "Пользователь"}</h2>
              <span>Личный аккаунт</span>
            </div>

            <span className="account-status">
              <span className="account-status-dot"></span>
              Активен
            </span>
          </div>

          <div className="account-divider"></div>

          <div className="account-details">
            <div className="account-detail">
              <span className="account-label">Имя пользователя</span>
              <span className="account-value">{user.name || "Не указано"}</span>
            </div>

            <div className="account-detail">
              <span className="account-label">Электронная почта</span>
              <span className="account-value">{user.email}</span>
            </div>
          </div>
        </section>

        <section className="account-card account-edit-card">
          <div className="account-card-heading">
            <div>
              <h2>Изменить почту</h2>
              <p>Укажите новый адрес электронной почты</p>
            </div>
          </div>

          <form className="account-form" onSubmit={emailReset}>
            <label htmlFor="newEmail">Новая почта</label>

            <input
              id="newEmail"
              type="email"
              placeholder="example@mail.com"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
            />

            <button type="submit" className="account-primary-button">
              Сохранить изменения
            </button>
          </form>
        </section>

        <section className="account-danger-card">
          <div>
            <h2>Удаление аккаунта</h2>
            <p>Это действие удалит данные аккаунта с этого устройства.</p>
          </div>

          <button
            type="button"
            className="account-delete-button"
            onClick={deleteAccount}
          >
            Удалить аккаунт
          </button>
        </section>
      </div>
    </main>
  )
}
