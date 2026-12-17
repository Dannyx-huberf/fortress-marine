import { ArrowUpRight, ShieldCheck, Target, Eye, MapPin, Users, Globe2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { clients } from '../data/siteData'

const heroImage =
  './images/gallery-hero.png'
const bandImage =
  './images/iii.png'

const values = [
  [
    '01',
    Target,
    'Our mission',
    'To deliver dependable marine, surveying and allied services through technical competence, practical experience and responsive client support.',
  ],
  [
    '02',
    Eye,
    'Our vision',
    'To be a trusted marine and offshore services partner recognised for sound judgement, professional integrity and consistent service delivery.',
  ],
  [
    '03',
    ShieldCheck,
    'Our approach',
    'To approach every assignment with care, clear communication, operational awareness and respect for the demands of the marine environment.',
  ],
]

const reach = [
  [MapPin, 'Nigeria', 'Offices in Apapa / Lagos, Port Harcourt and Warri.'],
  [Users, 'Regional representation', 'Representative offices in Angola, Benin, Ghana and Togo.'],
  [Globe2, 'Survey reach', 'Survey destinations include Cameroon, Equatorial Guinea, Gabon and Congo.'],
]

export default function About() {
  return (
    <main className="ab">
      <PageHero
        eyebrow="About FMLS"
        title="Experience, insight and dependable service."
        description="The people, experience and operating philosophy behind Fortress Marine Logistics Services Limited."
        image={heroImage}
        meta="EST. NIGERIA · 6.4281° N, 3.4219° E"
      />

      {/* Overview */}
      <section className="ab-section">
        <div className="container ab-split">
          <Reveal className="ab-split-left">
            <span className="ab-kicker">Company profile</span>
            <h2 className="ab-h2">A marine consultancy with a broad operational outlook.</h2>
            <Link to="/services" className="ab-link">
              Explore our services <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="ab-split-right">
            <p className="ab-lead">
              Fortress Marine Logistics Services Limited (FMLS) is an independent marine consultancy
              and survey company specialising in the marine, dry cargo survey and offshore oil
              industries.
            </p>
            <p>
              We are an established Nigerian marine services company, supported by experienced
              marine professionals and trained local surveyors serving local and international
              clients.
            </p>
            <p>
              Our work extends across marine warranty surveying, cargo inspection, vessel surveys,
              underwater work, engineering, laboratory and environmental services.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Framed statement band */}
      <section className="ab-band">
        <div className="container">
          <div className="ab-band-frame">
            <img src={bandImage} alt="Vessel at sea" />
            <div className="ab-band-shade" />
            <div className="ab-band-copy">
              <span>Core sectors</span>
              <strong>Oil. Marine. Allied services.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Standards / Values */}
      <section className="ab-section">
        <div className="container">
          <Reveal className="ab-head">
            <span className="ab-kicker">Guiding principles</span>
            <h2 className="ab-h2">The standards behind our work.</h2>
            <p>What guides the way we take on every assignment.</p>
          </Reveal>

          <div className="ab-values">
            {values.map(([num, Icon, title, text]) => (
              <div className="ab-value-card" key={title}>
                <div className="ab-value-top">
                  <span className="ab-value-num">{num}</span>
                  <Icon size={20} strokeWidth={1.75} className="ab-icon" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional reach */}
      <section className="ab-section ab-surface">
        <div className="container ab-split">
          <Reveal className="ab-split-left">
            <span className="ab-kicker">Footprint</span>
            <h2 className="ab-h2">Local knowledge. Regional perspective.</h2>
            <p className="ab-muted">
              Based in Nigeria, with representation across parts of West and Central Africa and
              survey work in neighbouring markets.
            </p>
          </Reveal>

          <div className="ab-reach-list">
            {reach.map(([Icon, title, text]) => (
              <div className="ab-reach-row" key={title}>
                <div className="ab-reach-icon">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="ab-section">
        <div className="container">
          <Reveal className="ab-head">
            <span className="ab-kicker">Track record</span>
            <h2 className="ab-h2">A history of serving varied industries.</h2>
            <p>Organisations across shipping, logistics, energy and industrial sectors.</p>
          </Reveal>

          <div className="ab-clients">
            {clients.map((client) => (
              <span key={client}>{client}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ab-cta">
        <div className="container ab-cta-inner">
          <div>
            <span className="ab-kicker">Start a conversation</span>
            <h2>Let’s discuss your operations.</h2>
            <p>Tell us how we can support your next assignment.</p>
          </div>
          <Link to="/contact" className="ab-btn">
            Contact our team <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}