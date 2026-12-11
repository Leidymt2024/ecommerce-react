import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Header() {
  const { count, setOpen } = useCart()
  return (
    <header className="head">
      <div className="wrap head-in">
        <Link to="/" className="logo" aria-label="Sabor Canario, inicio">
          <span className="sun" aria-hidden="true" />Sabor<b>Canario</b>
        </Link>
        <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Abrir carrito, ${count} productos`}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="10" cy="20" r="1.5" fill="currentColor"/><circle cx="17" cy="20" r="1.5" fill="currentColor"/></svg>
          Carrito {count > 0 && <span className="badge">{count}</span>}
        </button>
      </div>
    </header>
  )
}
