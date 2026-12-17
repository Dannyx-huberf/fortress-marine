import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import { company } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
  <Link to="/" className="brand brand-light">
    <img
      src="/documents/logo.png"
      alt="Fortress Marine Logistics Logo"
      className="footer-logo"
    />
    <span className="brand-copy">
      <strong>FORTRESS</strong>
      <small>MARINE LOGISTICS SERVICES</small>
    </span>
  </Link></div>
        <div><h4>Explore</h4><div className="footer-links"><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/projects">Projects</Link><Link to="/gallery">Gallery</Link><Link to="/certification">Certification</Link></div></div>
        <div><h4>Our services</h4><div className="footer-links"><Link to="/services/offshore">Offshore marine</Link><Link to="/services/surveying">Marine surveying</Link><Link to="/services/underwater">Underwater services</Link><Link to="/services/engineering">Engineering</Link><Link to="/services/laboratory">Laboratory & environment</Link></div></div>
        <div className="footer-contact"><h4>Get in touch</h4><p><MapPin size={17}/>{company.address}</p>{company.phones.map(phone => <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`}><Phone size={16}/>{phone}</a>)}<a href={`mailto:${company.email}`}><Mail size={16}/>{company.email}</a></div>
      </div>
      <div className="footer-bottom"><div className="container footer-bottom-inner"><span>© {new Date().getFullYear()} Fortress Marine Logistics Services Ltd. All rights reserved.</span><span>RC {company.rc} <i/> Built for confidence at sea.</span></div></div>
    </footer>
  )
}
