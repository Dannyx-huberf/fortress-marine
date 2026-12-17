import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { services } from '../data/siteData'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function ServiceDetail() {
  const { serviceId } = useParams()
  const service = services.find((item) => item.id === serviceId)

  if (!service) {
    return <Navigate to="/404" replace />
  }

  const otherServices = services.filter((item) => item.id !== service.id)

  return (
    <main className="sd">
      <PageHero
        eyebrow={`Service ${service.number}`}
        title={service.title}
        description={service.description}
        image={service.image}
        meta={`CAPABILITY SPEC · NO. ${service.number}`}
      />

      <section className="sd-section">
        <div className="container sd-grid">
          {/* Left: Visual + Quick Scope Summary */}
          <Reveal className="sd-visual">
  <div className="sd-frame">
    <img src={service.image} alt={service.title} />
  </div>
</Reveal>

          {/* Right: Overview & Scope Checklist */}
          <Reveal delay={0.1} className="sd-copy">
            <span className="sd-kicker">Service overview</span>
            <h2 className="sd-h2">Specialist support for demanding operations.</h2>
            <p className="sd-lead">
              Fortress Marine Logistics Services Limited provides a range of marine and allied
              capabilities.
            </p>

            {Array.isArray(service.details) && service.details.length > 0 && (
              <ul className="sd-bullets">
                {service.details.map((item, idx) => (
                  <li key={item}>
                    <span className="sd-bullet-num">{String(idx + 1).padStart(2, '0')}</span>
                    <CheckCircle2 size={17} className="sd-bullet-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="sd-actions">
              <Link to="/contact" className="sd-btn sd-btn-primary">
                Enquire about this service <ArrowUpRight size={16} />
              </Link>
              <Link to="/services" className="sd-btn sd-btn-ghost">
                <ArrowLeft size={16} />
                All services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related Capabilities Strip */}
      {otherServices.length > 0 && (
        <section className="sd-related">
          <div className="container">
            <div className="sd-related-head">
              <span className="sd-kicker">Other capabilities</span>
              <Link to="/services" className="sd-back-link">
                <ArrowLeft size={15} /> Back to all services
              </Link>
            </div>

            <div className="sd-related-list">
              {otherServices.map((item, idx) => (
                <Link key={item.id} to={`/services/${item.id}`} className="sd-related-row">
                  <span className="sd-rel-num">
                    {item.number || String(idx + 1).padStart(2, '0')}
                  </span>
                  <strong>{item.title}</strong>
                  <ArrowUpRight size={16} className="sd-rel-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}