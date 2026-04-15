import '../styles/ticker.css'

export default function Ticker() {
  const items = ['ULTRASONIDO', 'ELECTROCARDIOGRAMA', 'PROTECCIÓN MÉDICA', 'GEL ESPECIALIZADO', 'INSUMOS HOSPITALARIOS']
  
  return (
    <div className="ticker-wrap">
      <div className="ticker-move">
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </div>
    </div>
  )
}