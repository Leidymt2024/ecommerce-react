import { Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import Checkout from './pages/Checkout.jsx'
import Success from './pages/Success.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/producto/:id" element={<Product />} />
        <Route path="/pagar" element={<Checkout />} />
        <Route path="/pedido/:num" element={<Success />} />
        <Route path="*" element={<main className="wrap empty"><h1>Página no encontrada</h1><Link className="btn" to="/">Volver a la tienda</Link></main>} />
      </Routes>
      <CartDrawer />
      <footer className="foot wrap">
        <p><b>Sabor Canario</b> es una tienda ficticia creada como proyecto de portfolio: no vende productos reales y los precios son de ejemplo.</p>
        <p>Desarrollada por <a href="https://github.com/Leidymt2024">Leidy Troconis</a> con React, React Router y Vite.</p>
      </footer>
    </>
  )
}
