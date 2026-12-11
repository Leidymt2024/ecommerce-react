import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'

const SORTS = { rel: 'Destacados', asc: 'Precio: menor a mayor', desc: 'Precio: mayor a menor', az: 'Nombre A-Z' }

export default function Home() {
  const { products, status } = useCart()
  const [cat, setCat] = useState('Todos')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('rel')

  const cats = useMemo(() => ['Todos', ...new Set(products.map(p => p.cat))], [products])
  const list = useMemo(() => {
    const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    let r = products.filter(p => (cat === 'Todos' || p.cat === cat) && norm(p.name + ' ' + p.island).includes(norm(q)))
    if (sort === 'asc') r = [...r].sort((a, b) => a.price - b.price)
    if (sort === 'desc') r = [...r].sort((a, b) => b.price - a.price)
    if (sort === 'az') r = [...r].sort((a, b) => a.name.localeCompare(b.name, 'es'))
    return r
  }, [products, cat, q, sort])

  return (
    <main>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <span className="kicker">Producto local de Canarias</span>
            <h1>El sabor de Canarias,<br />directo a tu casa</h1>
            <p>Plátanos, papas antiguas, gofio y mojos de productores locales. Envío gratis a partir de 40 €.</p>
          </div>
          <div className="hero-art" aria-hidden="true"><span className="h1c" /><span className="h2c" /><span className="h3c" /></div>
        </div>
      </section>

      <section className="wrap shop">
        <div className="toolbar">
          <div className="cats" role="tablist" aria-label="Categorías">
            {cats.map(c => (
              <button key={c} role="tab" aria-selected={cat === c} className={`pill${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="tools">
            <input type="search" placeholder="Buscar producto o isla…" value={q} onChange={e => setQ(e.target.value)} aria-label="Buscar" />
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Ordenar">
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
        </div>

        {status === 'loading' && <div className="grid">{Array.from({ length: 8 }, (_, i) => <div key={i} className="card skel" />)}</div>}
        {status === 'error' && <p className="empty">No se pudo cargar el catálogo. Recarga la página.</p>}
        {status === 'ok' && (list.length
          ? <><p className="muted count">{list.length} {list.length === 1 ? 'producto' : 'productos'}</p><div className="grid">{list.map(p => <ProductCard key={p.id} p={p} />)}</div></>
          : <p className="empty">No hay productos que coincidan con «{q}».</p>)}
      </section>
    </main>
  )
}
