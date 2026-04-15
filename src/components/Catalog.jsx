import { useState } from 'react'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductCard from './ProductCard'
import '../styles/catalog.css'

export default function Catalog() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.c === active)

  return (
    <section className="catalog" id="catalogo">
      <div className="wrap">
        <div className="catalog-head">
          <div className="eyebrow">Catálogo</div>
          <h2 className="section-title">Todos nuestros <em>productos</em></h2>
        </div>

        <div className="filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat.k}
              className={`filter-btn ${active === cat.k ? 'active' : ''}`}
              onClick={() => setActive(cat.k)}
            >
              {cat.l}
            </button>
          ))}
        </div>

        <div className="catalog-grid">
          {filtered.map((product, i) => (
            <ProductCard key={i} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}