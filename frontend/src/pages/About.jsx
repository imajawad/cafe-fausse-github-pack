import React from 'react'
export default function About(){
  return (
    <div className="container grid-2">
      <div className="card">
        <h2>Our Story</h2>
        <p><strong>Founded in 2010</strong> by Chef Antonio Rossi and restaurateur Maria Lopez, Café Fausse blends traditional Italian flavors with modern culinary innovation. Our mission is to provide an unforgettable dining experience that reflects both quality and creativity.</p>
        <p>We are committed to locally sourced ingredients, impeccable service, and a romantic ambiance illuminated by chandeliers and candlelight.</p>
      </div>
      <img className="card" src="/images/gallery-cafe-interior.webp" alt="Dining room" />
    </div>
  )
}
