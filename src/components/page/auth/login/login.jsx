import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import "./style/login.css"

export default function Login() {
  const localUser = localStorage.getItem("user")
  const user = localUser ? JSON.parse(localUser) : null
  const [PasswordValue, setPasswordValue] = useState("")
  const [EmailValue, setEmailValue] = useState("")
  const navigate = useNavigate()
  useEffect(() => {
    if (user === null) {
      return
    }
    if (user.isLogged === true) {
      navigate("/")
    }
  }, [navigate, user?.isLogged])

  const handlePassword = (e) => {
    setPasswordValue(e.target.value)
  }
  const handleEmail = (e) => {
    setEmailValue(e.target.value)
  }
  const handleSubmit = (e) => {
    e.preventDefault()

    if (user == null) {
      return alert("Аккаунта нету, Зарегистрироваться")
    }
    if (!EmailValue.trim() || !PasswordValue.trim()) {
      return alert("Поле не может быть пустым")
    }
    if (
      user.email.trim() === EmailValue.trim() &&
      user.password.trim() === PasswordValue.trim()
    ) {
      alert("Поздравляю! Вы вошли в систему")
      const NewUser = { ...user, isLogged: true }
      localStorage.setItem("user", JSON.stringify(NewUser))
      navigate("/")
    } else {
      alert("Вы ввели неправильные данные")
    }
  }
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-heading">
          <div className="auth-logo">
            <span>Ua</span>
          </div>
          <h1>С возвращением</h1>
          <p>Войдите в свой аккаунт Ua Store</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email">Электронная почта</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              onChange={handleEmail}
              value={EmailValue}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Пароль</label>
            <input
              id="password"
              type="password"
              placeholder="Введите пароль"
              value={PasswordValue}
              onChange={handlePassword}
            />
          </div>

          <div className="auth-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Запомнить меня</span>
            </label>

            <a href="#">Забыли пароль?</a>
          </div>

          <button className="auth-submit" type="submit">
            Войти в аккаунт
          </button>
        </form>

        <div className="auth-divider">
          <span>или</span>
        </div>

        <p className="auth-switch">
          Ещё нет аккаунта?
          <Link to="/register">Зарегистрироваться</Link>
        </p>

        <p className="auth-policy">
          Продолжая, вы соглашаетесь с условиями использования сервиса.
        </p>
      </section>
    </main>
  )
}
