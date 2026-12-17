export default function SectionHeading({ eyebrow, title, text, light = false, center = false }) {
  return <div className={`section-heading ${light ? 'heading-light' : ''} ${center ? 'heading-center' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}
