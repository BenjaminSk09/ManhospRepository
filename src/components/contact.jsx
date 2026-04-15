import '../styles/contact.css'

export default function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="wrap">
        <div className="contact-box">
          <div className="eyebrow">Contacto</div>
          <h2 className="section-title">¿Listo para <em>cotizar?</em></h2>
          <p className="contact-info">
            Atención personalizada para hospitales y clínicas en toda la República de Guatemala.
          </p>
          <div className="contact-links">
            <a href="https://wa.me/502XXXXXX" className="c-link">WhatsApp Comercial</a>
            <a href="mailto:ventas@manhosp.com" className="c-link">ventas@manhosp.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}