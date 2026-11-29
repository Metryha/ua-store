import { BrowserRouter, Route, Routes } from "react-router"
import "./App.css"
import Login from "./components/page/auth/login/login"
import Register from "./components/page/auth/register/register"
import Cart from "./components/page/cart/cart"
import Catalog from "./components/page/catalog/catalog"
import Header from "./components/page/header/header"
import Main from "./components/page/main/main"
import Account from "./components/page/account/account"

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/" element={<Main />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
