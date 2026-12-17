import { MessageCircle } from 'lucide-react'
import { company } from '../data/siteData'
export default function WhatsAppFloat() {
  return <a className="whatsapp-float" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello Fortress Marine Logistics Services, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer" aria-label="Chat with Fortress on WhatsApp"><MessageCircle size={23}/><span>Chat with us</span></a>
}
