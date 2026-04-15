import '../styles/about.css'

export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="wrap about-grid">
        <div className="about-image">
          <div className="about-square" />
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800" alt="Médico" className="img-cover" />
        </div>
        <div className="about-text">
          <div className="eyebrow">Trayectoria</div>
          <h2 className="section-title">Comprometidos con la <em>Salud.</em></h2>
          <p className="about-p">
            Manhosp nace de la necesidad de proveer a los profesionales de la salud en Guatemala 
            con insumos de alta precisión. No solo vendemos productos, aseguramos la fidelidad 
            de cada diagnóstico mediante materiales certificados internacionalmente.
          </p>
          <div className="about-values">
            <div className="value-item"><span>01</span> Calidad ISO</div>
            <div className="value-item"><span>02</span> Entrega Inmediata</div>
            <div className="value-item"><span>03</span> Soporte Técnico</div>
          </div>
        </div>
      </div>
    </section>
  )
}