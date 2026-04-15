import '../styles/nav.css'

export default function Nav() {
  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className="nav">
      <div className="nav-brand">
        <div className="nav-mark">
          <div className="nav-cross" />
        </div>
        <div>
          <div className="nav-name">MANHOSP</div>
          <div className="nav-sub">Guatemala</div>
        </div>
      </div>

      <ul className="nav-links">
        <li><a onClick={() => scroll('catalogo')}>Catálogo</a></li>
        <li><a onClick={() => scroll('nosotros')}>Nosotros</a></li>
        <li><a onClick={() => scroll('contacto')}>Contacto</a></li>
      </ul>

      <button className="nav-cta" onClick={() => scroll('contacto')}>
        Cotizar
      </button>
    </nav>
  )
}