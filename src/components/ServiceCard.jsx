import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
export default function ServiceCard({ service, index = 0 }) {
  return <motion.article className="service-card" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .6, delay: index * .07 }}><div className="service-card-image"><img src={service.image} alt={service.title} loading="lazy"/><span>{service.number}</span></div><div className="service-card-body"><h3>{service.title}</h3><p>{service.description}</p><Link to={`/services/${service.id}`} className="text-link">Explore service <ArrowUpRight size={16}/></Link></div></motion.article>
}
