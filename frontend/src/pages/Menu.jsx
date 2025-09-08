import React from 'react'

const MenuSection = ({ title, items }) => (
  <div className="menu-section card">
    <h2>{title}</h2>
    {items.map((m, i) => (
      <div key={i} className="menu-item">
        <span><strong>{m.name}</strong> — {m.desc}</span>
        <span className="price">${m.price.toFixed(2)}</span>
      </div>
    ))}
  </div>
)

export default function Menu(){
  const starters = [
    { name: 'Bruschetta', desc: 'Fresh tomatoes, basil, olive oil, toasted baguette slices', price: 8.50 },
    { name: 'Caesar Salad', desc: 'Crisp romaine with homemade Caesar dressing', price: 9.00 }
  ]
  const mains = [
    { name: 'Grilled Salmon', desc: 'Lemon butter sauce, seasonal vegetables', price: 22.00 },
    { name: 'Ribeye Steak', desc: '12 oz prime cut with garlic mashed potatoes', price: 28.00 },
    { name: 'Vegetable Risotto', desc: 'Creamy Arborio rice with wild mushrooms', price: 18.00 }
  ]
  const desserts = [
    { name: 'Tiramisu', desc: 'Classic Italian dessert with mascarpone', price: 7.50 },
    { name: 'Cheesecake', desc: 'Creamy cheesecake with berry compote', price: 7.00 }
  ]
  const beverages = [
    { name: 'Red Wine (Glass)', desc: 'Selection of Italian reds', price: 10.00 },
    { name: 'White Wine (Glass)', desc: 'Crisp and refreshing', price: 9.00 },
    { name: 'Craft Beer', desc: 'Local artisan brews', price: 6.00 },
    { name: 'Espresso', desc: 'Strong and aromatic', price: 3.00 }
  ]

  return (
    <div className="container grid-2">
      <MenuSection title="Starters" items={starters} />
      <MenuSection title="Main Courses" items={mains} />
      <MenuSection title="Desserts" items={desserts} />
      <MenuSection title="Beverages" items={beverages} />
    </div>
  )
}
