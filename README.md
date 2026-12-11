# Sabor Canario · Tienda online en React

Tienda online de demostración con productos típicos de las islas Canarias, hecha con **React**, **React Router** y **Vite**.

**Pruébala:** https://leidymt2024.github.io/ecommerce-react/

> Tienda ficticia creada como proyecto de portfolio: no vende productos reales y los precios son de ejemplo.

## Funcionalidades

- **Catálogo cargado desde una API (JSON)**, con estados de carga (skeleton) y de error.
- **Filtro por categorías, buscador** (sin distinguir tildes ni mayúsculas) **y ordenación** por precio o nombre.
- **Página de detalle** de cada producto con selector de cantidad y productos relacionados.
- **Carrito lateral** con sumar, restar y eliminar, barra de progreso hacia el envío gratis (desde 40 €) y totales.
- **Carrito persistente**: se guarda en `localStorage` y se mantiene al recargar.
- **Proceso de compra simulado** con validación en tiempo real (correo, código postal de Canarias 35xxx/38xxx y tarjeta de 16 cifras) y página de confirmación.
- **Fotos de producto realistas** (generadas con IA en Canva) en `public/img/`.
- Diseño adaptable a móvil y accesible: navegación con teclado, `aria-label` y cierre del carrito con Escape.

## Tecnología

| | |
| --- | --- |
| Interfaz | React 18 con componentes funcionales y Hooks (`useState`, `useEffect`, `useReducer`, `useMemo`, `useContext`) |
| Estado global | Context API + `useReducer` para el carrito |
| Rutas | React Router 6 (`HashRouter`, rutas dinámicas `/producto/:id`) |
| Build | Vite 5 |
| Estilos | CSS propio con variables, Grid y Flexbox |
| Publicación | GitHub Pages desde la carpeta `/docs` |

## Estructura

```
src/
  context/CartContext.jsx   estado del carrito y carga del catálogo
  components/               Header, ProductCard, ProductArt (foto), CartDrawer
  pages/                    Home, Product, Checkout, Success
public/products.json        catálogo (simula una API)
docs/                       versión compilada que publica GitHub Pages
```

## Ejecutar en local

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera la carpeta docs/
```

## Cómo se hizo

Es la evolución de la tienda con carrito que hice en el bootcamp de Code Space Academy, rehecha con **Claude Code**: definí las funcionalidades, el diseño y las reglas de negocio, y revisé y probé el código, incluido el flujo completo de compra.

---
Leidy Troconis · [GitHub](https://github.com/Leidymt2024) · [LinkedIn](https://linkedin.com/in/leidytroconis)
