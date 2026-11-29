import { Link } from "react-router"
import "./style/header.css"

export default function Header() {
  const localUser = localStorage.getItem("user")
  const user = localUser ? JSON.parse(localUser) : null
  return (
    <header className="header">
      <div className="header-main">
        <Link to="/" className="logo-contanier">
          <svg
            width={75}
            viewBox="0 0 500 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="icons-logo"
          >
            <defs>
              <linearGradient id="uaRed" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#ff3448" />
                <stop offset="1" stopColor="#b90020" />
              </linearGradient>

              <linearGradient id="uaBlue" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#2876d9" />
                <stop offset="1" stopColor="#061b45" />
              </linearGradient>

              <linearGradient id="uaWhite" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#fff" />
                <stop offset="1" stopColor="#b9c9e8" />
              </linearGradient>
            </defs>

            {/* Shopping bag */}
            <path
              d="M92 112 L390 80 L424 282 L72 304 Z"
              fill="url(#uaBlue)"
              stroke="#07152e"
              strokeWidth="9"
              strokeLinejoin="round"
            />

            <path d="M245 96 L390 80 L424 282 L245 295 Z" fill="url(#uaRed)" />

            {/* Bag handle */}
            <path
              d="M145 112 C145 8 345 0 345 105"
              stroke="#07152e"
              strokeWidth="25"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="M145 112 C145 8 345 0 345 105"
              stroke="url(#uaBlue)"
              strokeWidth="15"
              strokeLinecap="round"
              fill="none"
            />

            {/* Stars */}
            {[
              [120, 145],
              [170, 125],
              [215, 145],
              [110, 205],
              [185, 210],
              [145, 255],
            ].map(([x, y], i) => (
              <path
                key={i}
                d="M0 -12 L3 -4 L12 -4 L5 2 L8 11 L0 6 L-8 11 L-5 2 L-12 -4 L-3 -4 Z"
                transform={`translate(${x} ${y})`}
                fill="white"
              />
            ))}

            {/* UA letters */}
            <g
              fontFamily="Arial Black, Impact, sans-serif"
              fontWeight="900"
              fontStyle="italic"
              textAnchor="middle"
              stroke="#07152e"
              strokeWidth="12"
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              <text x="185" y="238" fontSize="145" fill="url(#uaWhite)">
                U
              </text>
              <text x="325" y="238" fontSize="145" fill="url(#uaRed)">
                A
              </text>
            </g>

            {/* STORE background */}
            <path
              d="M65 253 L431 231 L414 315 L75 332 Z"
              fill="#07152e"
              stroke="white"
              strokeWidth="5"
            />

            {/* STORE text */}
            <text
              x="245"
              y="305"
              fontFamily="Arial Black, Impact, sans-serif"
              fontSize="66"
              fontWeight="900"
              fontStyle="italic"
              textAnchor="middle"
              fill="url(#uaWhite)"
            >
              STORE
            </text>

            {/* American swoosh */}
            <path
              d="M40 305 C125 360 360 350 465 248"
              stroke="#07152e"
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="M40 299 C145 345 365 335 465 242"
              stroke="url(#uaRed)"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />

            {/* Star decoration */}
            <path
              d="M430 145 L442 172 L471 175 L449 194 L456 222 L430 207 L405 222 L412 194 L390 175 L419 172 Z"
              fill="url(#uaWhite)"
              stroke="#07152e"
              strokeWidth="6"
            />
          </svg>
          <span>Ua Store</span>
        </Link>

        <nav className="menu-contanier">
          <ul>
            <li>
              <Link to="/about">О магазине</Link>
            </li>
            <li>
              <Link to="/catalog">Каталог</Link>
            </li>
            <li>
              <Link to="/cart">Корзина</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="button-contanier">
        <Link to="/login">
          <button>
            {user?.isLogged
              ? `Добро пожаловать, ${user.name}`
              : "Авторизоваться"}
          </button>
        </Link>
      </div>
    </header>
  )
}
