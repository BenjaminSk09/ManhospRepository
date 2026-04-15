import '../styles/productcard.css'

export default function ProductCard({ product }) {
  return (
    <div className="pc">
      <div className="pc-img-wrap">
        <img src={product.img} alt={product.n} className="pc-img" />
      </div>
      <div className="pc-body">
        <div className="pc-cat">{product.cl}</div>
        <div className="pc-name">{product.n}</div>
        <div className="pc-desc">{product.d}</div>
        <div className="pc-footer">
          <div>
            <div className="pc-price">Q {product.p.toLocaleString()}</div>
            <div className="pc-unit">por {product.u}</div>
          </div>
          <div className="pc-arrow">→</div>
        </div>
      </div>
    </div>
  )
}