import React from 'react'
export default function Home(){
  return (
    <section className="hero container">
      <img src="/images/home-cafe-fausse.webp" alt="Café Fausse interior" />
      <div className="card">
        <h1>Welcome to Café Fausse</h1>
        <p>Where classic Italian flavors meet contemporary artistry. Join us for an unforgettable dining experience in the heart of Washington, DC.</p>
        <div className="badges">
          <span className="badge">Culinary Excellence Award – 2022</span>
          <span className="badge">Restaurant of the Year – 2023</span>
          <span className="badge">Best Fine Dining – 2023</span>
        </div>
      </div>
    </section>
  )
}
