import React from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Reservations from './pages/Reservations.jsx'
import About from './pages/About.jsx'
import Gallery from './pages/Gallery.jsx'

const navLinkClass = ({ isActive }) => isActive ? "nav-link active" : "nav-link"

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <Link to="/">Café Fausse</Link>
          <span className="tagline">Fine Dining • Est. 2010</span>
        </div>
        <nav className="nav">
          <NavLink className={navLinkClass} to="/menu">Menu</NavLink>
          <NavLink className={navLinkClass} to="/reservations">Reservations</NavLink>
          <NavLink className={navLinkClass} to="/about">About</NavLink>
          <NavLink className={navLinkClass} to="/gallery">Gallery</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>

      <footer className="footer">
        <div>
          <strong>Hours:</strong> Mon–Sat 5:00–11:00 PM; Sun 5:00–9:00 PM
        </div>
        <div>
          <strong>Address:</strong> 1234 Culinary Ave, Suite 100, Washington, DC 20002 •
          <strong> Phone:</strong> (202) 555-4567
        </div>
        <Newsletter />
      </footer>
    </div>
  )
}

function Newsletter() {
  const [email, setEmail] = React.useState('')
  const [msg, setMsg] = React.useState('')
  const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

  const onSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    const res = await fetch(`${base}/api/newsletter/subscribe`, {
      method:'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email })
    })
    const data = await res.json()
    setMsg(data.message || data.error || 'Saved')
  }

  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <label>Join our newsletter</label>
      <input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required />
      <button type="submit">Subscribe</button>
      {msg && <span className="msg">{msg}</span>}
    </form>
  )
}
