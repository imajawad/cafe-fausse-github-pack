import React from 'react'

export default function Reservations(){
  const [form, setForm] = React.useState({
    time_slot: '', guests: 2, name: '', email: '', phone: ''
  })
  const [resp, setResp] = React.useState(null)
  const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setResp(null)
    const res = await fetch(`${base}/api/reservations`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    })
    const data = await res.json()
    setResp(data)
  }

  return (
    <div className="container">
      <h1>Reserve a Table</h1>
      <form className="res-form" onSubmit={submit}>
        <label>
          Date & Time
          <input type="datetime-local" name="time_slot" value={form.time_slot} onChange={update} required />
        </label>
        <label>
          Number of Guests
          <input type="number" min="1" max="12" name="guests" value={form.guests} onChange={update} required />
        </label>
        <label>
          Your Name
          <input name="name" value={form.name} onChange={update} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={update} required />
        </label>
        <label>
          Phone (optional)
          <input name="phone" value={form.phone} onChange={update} />
        </label>
        <button type="submit">Book Now</button>
      </form>

      {resp && (
        <div className="card" style={{marginTop:'1rem'}}>
          {resp.ok
            ? <p>Success! Table <strong>{resp.reservation.table_number}</strong> is booked for <strong>{new Date(resp.reservation.time_slot).toLocaleString()}</strong>.</p>
            : <p style={{color:'var(--gold)'}}>{resp.message || resp.error}</p>}
        </div>
      )}
    </div>
  )
}
