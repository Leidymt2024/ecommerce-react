import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)
const KEY = 'sabor-canario-carrito'
export const FREE_SHIPPING = 40
export const SHIPPING = 4.95

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const qty = (state[action.id] || 0) + (action.qty || 1)
      return { ...state, [action.id]: Math.min(qty, 20) }
    }
    case 'set': {
      if (action.qty <= 0) {
        const { [action.id]: _, ...rest } = state
        return rest
      }
      return { ...state, [action.id]: Math.min(action.qty, 20) }
    }
    case 'remove': {
      const { [action.id]: _, ...rest } = state
      return rest
    }
    case 'clear':
      return {}
    default:
      return state
  }
}

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [open, setOpen] = useState(false)

  // Consumo de la "API": catálogo en JSON servido junto a la web
  useEffect(() => {
    fetch('./products.json')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then(data => { setProducts(data); setStatus('ok') })
      .catch(() => setStatus('error'))
  }, [])

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* sin almacenamiento */ }
  }, [items])

  const value = useMemo(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: products.find(p => p.id === id), qty }))
      .filter(l => l.product)
    const count = lines.reduce((s, l) => s + l.qty, 0)
    const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0)
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING
    return { items, lines, count, subtotal, shipping, total: subtotal + shipping, products, status, open, setOpen, dispatch }
  }, [items, products, status, open])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
export const euro = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
