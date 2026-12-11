import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart, euro } from '../context/CartContext.jsx'

const ISLAS = ['Tenerife', 'Gran Canaria', 'Lanzarote', 'Fuerteventura', 'La Palma', 'La Gomera', 'El Hierro', 'La Graciosa']

function validate(f) {
  const e = {}
  if (f.nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = 'Revisa el correo electrónico.'
  if (f.direccion.trim().length < 6) e.direccion = 'Indica calle y número.'
  if (!f.isla) e.isla = 'Elige tu isla.'
  if (!/^(35|38)\d{3}$/.test(f.cp)) e.cp = 'Solo enviamos a Canarias: el código postal empieza por 35 o 38.'
  if (!/^\d{16}$/.test(f.tarjeta.replace(/\s/g, ''))) e.tarjeta = 'La tarjeta debe tener 16 cifras (es una simulación, no se cobra nada).'
  return e
}

export default function Checkout() {
  const { lines, subtotal, shipping, total, dispatch } = useCart()
  const nav = useNavigate()
  const [f, setF] = useState({ nombre: '', email: '', direccion: '', isla: '', cp: '', tarjeta: '' })
  const [sent, setSent] = useState(false)
  const set = k => e => setF({ ...f, [k]: e.target.value })
  // Tras el primer intento, los errores se recalculan al escribir
  const errors = sent ? validate(f) : {}

  if (!lines.length) return <main className="wrap empty"><h1>Tu carrito está vacío</h1><Link className="btn" to="/">Ir a la tienda</Link></main>

  const submit = e => {
    e.preventDefault()
    const errs = validate(f)
    setSent(true)
    if (Object.keys(errs).length) return
    const num = 'SC-' + Date.now().toString().slice(-6)
    dispatch({ type: 'clear' })
    nav(`/pedido/${num}`, { state: { total, nombre: f.nombre.split(' ')[0] } })
  }
  const field = (k, label, props = {}) => (
    <label className={sent && errors[k] ? 'bad' : ''}>
      {label}
      <input value={f[k]} onChange={set(k)} {...props} aria-invalid={!!(sent && errors[k])} />
      {sent && errors[k] && <small>{errors[k]}</small>}
    </label>
  )

  return (
    <main className="wrap checkout">
      <form onSubmit={submit} noValidate>
        <h1>Finalizar compra</h1>
        <p className="muted">Pago simulado: es una tienda de demostración y no se realiza ningún cargo.</p>
        <fieldset>
          <legend>Datos de envío</legend>
          {field('nombre', 'Nombre y apellidos', { autoComplete: 'name' })}
          {field('email', 'Correo electrónico', { type: 'email', autoComplete: 'email' })}
          {field('direccion', 'Dirección', { autoComplete: 'street-address' })}
          <div className="two">
            <label className={sent && errors.isla ? 'bad' : ''}>
              Isla
              <select value={f.isla} onChange={set('isla')}><option value="">Elige…</option>{ISLAS.map(i => <option key={i}>{i}</option>)}</select>
              {sent && errors.isla && <small>{errors.isla}</small>}
            </label>
            {field('cp', 'Código postal', { inputMode: 'numeric', maxLength: 5, autoComplete: 'postal-code' })}
          </div>
        </fieldset>
        <fieldset>
          <legend>Pago</legend>
          {field('tarjeta', 'Número de tarjeta', { inputMode: 'numeric', placeholder: '4000 0000 0000 0000', autoComplete: 'off' })}
        </fieldset>
        <button className="btn block" type="submit">Pagar {euro(total)}</button>
      </form>
      <aside className="summary">
        <h2>Resumen</h2>
        <ul>{lines.map(({ product: p, qty }) => <li key={p.id}><span>{qty} × {p.name}</span><b>{euro(p.price * qty)}</b></li>)}</ul>
        <dl className="totals">
          <div><dt>Subtotal</dt><dd>{euro(subtotal)}</dd></div>
          <div><dt>Envío</dt><dd>{shipping === 0 ? 'Gratis' : euro(shipping)}</dd></div>
          <div className="grand"><dt>Total</dt><dd>{euro(total)}</dd></div>
        </dl>
      </aside>
    </main>
  )
}
