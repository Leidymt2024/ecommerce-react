import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductArt from '../components/ProductArt.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useCart, euro } from '../context/CartContext.jsx'

export default function Product() {
  const { id } = useParams()
  const { products, status, dispatch, setOpen } = useCart()
  const [qty, setQty] = useState(1)
  const p = products.find(x => x.id === id)

  if (status === 'loading') return <main className="wrap empty">Cargando…</main>
  if (!p) return <main className="wrap empty"><h1>Producto no encontrado</h1><Link className="btn" to="/">Volver a la tienda</Link></main>

  const related = products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3)
  return (
    <main className="wrap">
      <nav className="crumbs"><Link to="/">Tienda</Link> / <span>{p.cat}</span></nav>
      <section className="detail">
        <div className="detail-art"><ProductArt product={p} /></div>
        <div>
          <span className="kicker">{p.cat} · {p.island}</span>
          <h1>{p.name}</h1>
          <p className="muted">{p.size}</p>
          <p className="big-price">{euro(p.price)}</p>
          <p>{p.desc}</p>
          <div className="buy">
            <div className="qty lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Menos">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Más">+</button>
            </div>
            <button className="btn" onClick={() => { dispatch({ type: 'add', id: p.id, qty }); setOpen(true); setQty(1) }}>Añadir al carrito · {euro(p.price * qty)}</button>
          </div>
        </div>
      </section>
      {related.length > 0 && <section className="shop"><h2>También te puede gustar</h2><div className="grid">{related.map(r => <ProductCard key={r.id} p={r} />)}</div></section>}
    </main>
  )
}
