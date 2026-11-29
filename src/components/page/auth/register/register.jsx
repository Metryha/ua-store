import { useState } from "react"
import { Link, useNavigate } from "react-router"
import "./style/register.css"

export default function Register() {
  const [UserNameValue, setUserNameValue] = useState("")
  const [EmailValue, setEmailValue] = useState("")
  const [PasswordValue, setPasswordValue] = useState("")
  const [ConfirPolicy, setConfirPolicy] = useState(false)
  const [ConfirmPasswordValue, setConfirmPasswordValue] = useState("")
  const navigate = useNavigate()
  const handleUserName = (e) => {
    setUserNameValue(e.target.value)
  }
  const handleEmail = (e) => {
    setEmailValue(e.target.value)
  }
  const handlePassword = (e) => {
    setPasswordValue(e.target.value)
  }
  const handleConfirmPasswordValue = (e) => {
    setConfirmPasswordValue(e.target.value)
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!ConfirPolicy) {
      return alert(
        "Увы, Вы не приняли условия нашей политики и мы не можем продолжить регистрацию",
      )
    }
    if (!UserNameValue.trim() || !EmailValue.trim() || !PasswordValue.trim()) {
      return alert("Поле не может быть пустым")
    } else if (PasswordValue.trim() !== ConfirmPasswordValue.trim()) {
      return alert("Пароли не совпадают")
    }
    const newUser = {
      name: UserNameValue,
      email: EmailValue,
      password: PasswordValue,
      isLogged: false,
    }
    localStorage.setItem("user", JSON.stringify(newUser))
    navigate("/login")
  }
  return (
    <main className="register-page">
      <section className="register-card">
        <div className="register-heading">
          <div className="register-logo">
            <span>Ua</span>
          </div>

          <h1>Создать аккаунт</h1>
          <p>Присоединяйтесь к Ua Store</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-field">
            <label htmlFor="username">Имя пользователя</label>
            <input
              id="username"
              type="text"
              placeholder="Введите ваше имя"
              autoComplete="username"
              value={UserNameValue}
              onChange={handleUserName}
            />
          </div>

          <div className="register-field">
            <label htmlFor="email">Электронная почта</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              value={EmailValue}
              onChange={handleEmail}
            />
          </div>

          <div className="register-field">
            <label htmlFor="password">Пароль</label>
            <input
              id="password"
              type="password"
              placeholder="Придумайте пароль"
              autoComplete="new-password"
              value={PasswordValue}
              onChange={handlePassword}
            />
          </div>

          <div className="register-field">
            <label htmlFor="confirmPassword">Повторите пароль</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Повторите пароль"
              autoComplete="new-password"
              value={ConfirmPasswordValue}
              onChange={handleConfirmPasswordValue}
            />
          </div>

          <label className="register-agreement">
            <input
              type="checkbox"
              checked={ConfirPolicy}
              onChange={(e) => setConfirPolicy(e.target.checked)}
            />
            <span>Я принимаю условия использования сервиса</span>
          </label>

          <button type="submit" className="register-submit">
            Создать аккаунт
          </button>
        </form>

        <div className="register-divider">
          <span>или</span>
        </div>

        <p className="register-switch">
          Уже есть аккаунт?
          <Link to="/login">Войти</Link>
        </p>

        <p className="register-policy">Ваши данные будут надёжно защищены.</p>
      </section>
    </main>
  )
}
