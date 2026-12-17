import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
export default function NotFound() { return <section className="not-found"><span>404</span><h1>Looks like this route is off course.</h1><p>The page you are looking for could not be found.</p><Link to="/" className="button button-dark"><ArrowLeft size={17}/> Return home</Link></section> }
