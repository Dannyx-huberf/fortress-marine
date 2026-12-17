import { ArrowDownToLine, ShieldCheck, FileCheck2, Building2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { company } from '../data/siteData'

const heroImage =
  'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85'

export default function Certification() {
  return (
    <main className="ct">
      <PageHero
        eyebrow="Corporate Credentials"
        title="Company registration and credentials."
        description="Corporate information and the Certificate of Incorporation supplied in the Fortress company profile."
        image={heroImage}
        meta="CAC REGISTRY · FEDERAL REPUBLIC OF NIGERIA"
      />

      <section className="ct-section">
        <div className="container ct-grid">
          {/* Left: Registration Details */}
          <Reveal className="ct-info">
            <span className="ct-kicker">Corporate registration</span>
            <h2 className="ct-h2">Registered in the Federal Republic of Nigeria.</h2>
            <p className="ct-lead">
              The supplied company profile includes a Certificate of Incorporation issued by the
              Corporate Affairs Commission.
            </p>

            <div className="ct-registry">
              <div className="ct-reg-row">
                <div className="ct-reg-icon">
                  <ShieldCheck size={18} strokeWidth={1.8} />
                </div>
                <div>
                  <span>Certificate of Incorporation</span>
                  <strong>RC {company.rc}</strong>
                </div>
              </div>

              <div className="ct-reg-row">
                <div className="ct-reg-icon">
                  <Building2 size={18} strokeWidth={1.8} />
                </div>
                <div>
                  <span>Registered entity</span>
                  <strong>Fortress Marine Logistics Services Limited</strong>
                </div>
              </div>
            </div>

            <p className="ct-note">
              The certificate image is reproduced from page 24 of the supplied PDF. Please verify
              the document is current and suitable for public display before publishing.
            </p>

            <a
              className="ct-btn"
              href="/documents/cac-certificate.jpg"
              download="Fortress-CAC-Certificate.jpg"
            >
              <span>Download certificate image</span>
              <ArrowDownToLine size={16} />
            </a>
          </Reveal>

          {/* Right: Certificate Preview Frame */}
          <Reveal className="ct-visual" delay={0.12}>
            <div className="ct-sheet">
              <div className="ct-sheet-top">
                <span>DOC REF // CAC-INC</span>
                <span>
                  <FileCheck2 size={14} />
                  OFFICIAL DOCUMENT PROVIDED BY COMPANY
                </span>
              </div>

              <div className="ct-sheet-frame">
                <img
                  src="/documents/cac-certificate.jpg"
                  alt="Fortress Marine Logistics Services Limited CAC Certificate of Incorporation"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}