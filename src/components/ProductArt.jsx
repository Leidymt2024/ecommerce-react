// Foto de producto (imágenes en public/img). Si falla la carga, muestra un fondo neutro.
export default function ProductArt({ product, size }) {
  const style = size ? { width: size, height: size } : undefined
  return (
    <img
      className="product-img"
      src={product.img}
      alt={product.name}
      loading="lazy"
      width="600"
      height="600"
      style={style}
      onError={e => { e.currentTarget.style.visibility = 'hidden' }}
    />
  )
}
