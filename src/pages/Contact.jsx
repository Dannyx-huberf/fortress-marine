import { useState } from 'react'
import { ArrowUpRight, MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { company } from '../data/siteData'

const heroImage =
  'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const update = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nSubject: ${form.subject}\n\n${form.message}`
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      form.subject || 'Website enquiry'
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <main className="cn">
      <PageHero
        eyebrow="Contact Fortress"
        title="Let's talk about your next operation."
        description="Contact our team for marine surveying, offshore support, cargo inspection and allied service enquiries."
        image={heroImage}
        meta="OPERATIONS DESK · LAGOS, NIGERIA"
      />

      <section className="cn-section">
        <div className="container cn-grid">
          {/* Left: Direct Contact Directory */}
          <Reveal className="cn-info">
            <span className="cn-kicker">Get in touch</span>
            <h2 className="cn-h2">We're ready to hear from you.</h2>
            <p className="cn-body">
              Reach out to discuss your project requirements or request further information about our
              services.
            </p>

            <div className="cn-directory">
              <div className="cn-dir-row">
                <span className="cn-dir-icon">
                  <MapPin size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <small>HEAD OFFICE ADDRESS (AS SHOWN ON COVER)</small>
                  <strong>{company.address}</strong>
                </div>
              </div>

              <div className="cn-dir-row">
                <span className="cn-dir-icon">
                  <Phone size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <small>PHONE LINES</small>
                  <div className="cn-dir-links">
                    {company.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`}>
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="cn-dir-row">
                <span className="cn-dir-icon">
                  <Mail size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <small>EMAIL ADDRESS</small>
                  <div className="cn-dir-links">
                    <a href={`mailto:${company.email}`}>{company.email}</a>
                    {company.additionalEmail && (
                      <a href={`mailto:${company.additionalEmail}`}>
                        {company.additionalEmail}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <a
              className="cn-wa-btn"
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              <span>Chat with us on WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>
          </Reveal>

          {/* Right: Enquiry Form */}
          <Reveal className="cn-form-card" delay={0.12}>
            <div className="cn-form-head">
              <span className="cn-kicker">Send an enquiry</span>
              <h3>How can we assist you?</h3>
              <p>
                Complete the form and your email application will open with the enquiry details ready
                to send.
              </p>
            </div>

            <form className="cn-form" onSubmit={submit}>
              <label className="cn-field">
                <span>Full name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your full name"
                  required
                />
              </label>

              <div className="cn-form-row">
                <label className="cn-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="cn-field">
                  <span>Phone number</span>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="Your phone number"
                  />
                </label>
              </div>

              <label className="cn-field">
                <span>Subject</span>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  placeholder="What is your enquiry about?"
                  required
                />
              </label>

              <label className="cn-field">
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  rows={5}
                  placeholder="Tell us a little about your requirements..."
                  required
                />
              </label>

              <button className="cn-submit" type="submit">
                <span>Prepare enquiry</span>
                <Send size={15} />
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Location & Map */}
      <section className="cn-map-section">
        <div className="container">
          <div className="cn-map-card">
            <div className="cn-map-info">
  <span className="cn-kicker">Find our office</span>
  <h3>Lagos, Nigeria</h3>
  <p>{company.address}</p>

  <a
    href="https://www.google.com/maps/search/?api=1&query=Plot+1200%2C+A+Close%2C+6th%2C+Lagos%2C+Nigeria"
    target="_blank"
    rel="noreferrer"
    className="cn-map-link"
  >
    <span>Open directions</span>
    <ArrowUpRight size={16} />
  </a>
</div>

<div className="cn-map-frame">
  <iframe
    title="Fortress Marine Logistics location map"
    src="https://maps.google.com/maps?q=Plot%201200%2C%20A%20Close%2C%206th%2C%20Lagos%2C%20Nigeria&z=15&output=embed"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
          </div>
        </div>
      </section>
    </main>
  )
}