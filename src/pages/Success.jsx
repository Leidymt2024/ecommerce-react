import { Link, useLocation, useParams } from 'react-router-dom'
import { euro } from '../context/CartContext.jsx'

export default function Success() {
  const { num } = useParams()
  const { state } = useLocation()
  return (
    <main className="wrap empty ok">
      <div className="check" aria-hidden="true">✓</div>
      <h1>¡Gracias{state?.nombre ? `, ${state.nombre}` : ''}!</h1>
      <p>Tu pedido <b>{num}</b>{state?.total ? <> por <b>{euro(state.total)}</b></> : null} se ha registrado (simulación).</p>
      <Link className="btn" to="/">Volver a la tienda</Link>
    </main>
  )
}
