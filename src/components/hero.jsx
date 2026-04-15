import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-text">MH</div>
      <div className="wrap hero-grid">
        <div className="hero-content">
          <div className="eyebrow fade-up d1">Equipamiento Médico</div>
          <h1 className="hero-title fade-up d2">
            Precisión que <br /> 
            <em>define confianza.</em>
          </h1>
          <p className="hero-desc fade-up d3">
            Suministros médicos de alta especialidad para clínicas y hospitales en Guatemala. 
            Calidad certificada en cada diagnóstico.
          </p>
        </div>
        
        <div className="hero-stats fade-in d5">
          <div className="stat-item">
            <span className="stat-num">+15</span>
            <span className="stat-label">Años de <br/>experiencia</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">100%</span>
            <span className="stat-label">Calidad <br/>Garantizada</span>
          </div>
        </div>
      </div>
    </section>
  )
}