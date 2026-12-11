import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart, euro, FREE_SHIPPING } from '../context/CartContext.jsx'
import ProductArt from './ProductArt.jsx'

export default function CartDrawer() {
  const { open, setOpen, lines, subtotal, shipping, total, dispatch } = useCart()
  const nav = useNavigate()
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    ref.current?.focus()
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const left = Math.max(FREE_SHIPPING - subtotal, 0)
  return (
    <>
      <div className={`veil${open ? ' on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? ' on' : ''}`} aria-hidden={!open} aria-label="Carrito" role="dialog" tabIndex={-1} ref={ref}>
        <div className="drawer-head">
          <h2>Tu carrito</h2>
          <button className="x" onClick={() => setOpen(false)} aria-label="Cerrar carrito">×</button>
        </div>
        {lines.length === 0 ? (
          <div className="drawer-empty"><p>Tu carrito está vacío.</p><button className="btn" onClick={() => setOpen(false)}>Seguir comprando</button></div>
        ) : (
          <>
            <div className="ship">
              {left > 0 ? <>Te faltan <b>{euro(left)}</b> para el envío gratis</> : <b>¡Tienes envío gratis!</b>}
              <span className="ship-bar"><i style={{ width: `${Math.min(subtotal / FREE_SHIPPING * 100, 100)}%` }} /></span>
            </div>
            <ul className="lines">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id}>
                  <ProductArt product={p} size={56} />
                  <div className="line-info">
                    <b>{p.name}</b><span className="muted">{p.size} · {euro(p.price)}</span>
                    <div className="qty">
                      <button onClick={() => dispatch({ type: 'set', id: p.id, qty: qty - 1 })} aria-label={`Quitar una unidad de ${p.name}`}>−</button>
                      <span aria-live="polite">{qty}</span>
                      <button onClick={() => dispatch({ type: 'set', id: p.id, qty: qty + 1 })} aria-label={`Añadir una unidad de ${p.name}`}>+</button>
                      <button className="link" onClick={() => dispatch({ type: 'remove', id: p.id })}>Eliminar</button>
                    </div>
                  </div>
                  <b className="line-total">{euro(p.price * qty)}</b>
                </li>
              ))}
            </ul>
            <dl className="totals">
              <div><dt>Subtotal</dt><dd>{euro(subtotal)}</dd></div>
              <div><dt>Envío</dt><dd>{shipping === 0 ? 'Gratis' : euro(shipping)}</dd></div>
              <div className="grand"><dt>Total</dt><dd>{euro(total)}</dd></div>
            </dl>
            <button className="btn block" onClick={() => { setOpen(false); nav('/pagar') }}>Finalizar compra</button>
          </>
        )}
      </aside>
    </>
  )
}
