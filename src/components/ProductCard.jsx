import { Link } from 'react-router-dom'
import ProductArt from './ProductArt.jsx'
import { useCart, euro } from '../context/CartContext.jsx'

export default function ProductCard({ p }) {
  const { dispatch, setOpen } = useCart()
  return (
    <article className="card">
      <Link to={`/producto/${p.id}`} className="card-art" aria-label={`Ver ${p.name}`}>
        <ProductArt product={p} />
        <span className="island">{p.island}</span>
      </Link>
      <div className="card-body">
        <Link to={`/producto/${p.id}`} className="card-name">{p.name}</Link>
        <span className="muted">{p.size}</span>
        <div className="card-foot">
          <b className="price">{euro(p.price)}</b>
          <button className="btn sm" onClick={() => { dispatch({ type: 'add', id: p.id }); setOpen(true) }}>Añadir</button>
        </div>
      </div>
    </article>
  )
}
