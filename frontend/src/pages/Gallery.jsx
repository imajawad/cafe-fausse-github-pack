import React from 'react'
const imgs = [
  '/images/gallery-cafe-interior.webp',
  '/images/gallery-ribeye-steak.webp',
  '/images/gallery-special-event.webp'
]
export default function Gallery(){
  const [open, setOpen] = React.useState(null)
  return (
    <div className="container">
      <h1>Gallery</h1>
      <div className="gallery-grid">
        {imgs.map((src, i) => (
          <img key={i} src={src} onClick={()=>setOpen(src)} alt={"gallery "+i} />
        ))}
      </div>

      <div className="card" style={{marginTop:'1rem'}}>
        <h3>Awards & Reviews</h3>
        <ul>
          <li>Culinary Excellence Award – 2022</li>
          <li>Restaurant of the Year – 2023</li>
          <li>Best Fine Dining Experience – Foodie Magazine, 2023</li>
        </ul>
        <blockquote>“Exceptional ambiance and unforgettable flavors.” – Gourmet Review</blockquote>
        <blockquote>“A must-visit restaurant for food enthusiasts.” – The Daily Bite</blockquote>
      </div>

      {open && (
        <div className="lightbox" onClick={()=>setOpen(null)}>
          <img src={open} alt="Large view" />
        </div>
      )}
    </div>
  )
}
