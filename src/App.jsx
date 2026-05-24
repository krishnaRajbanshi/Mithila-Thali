import { useMemo, useState } from 'react'

const menuItems = [
  { id: 1, name: 'Royal Mithila Thali', category: 'Mithila Thali', price: 699, image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=1200&auto=format&fit=crop', desc: 'Traditional platter with dal, rice, tarkari, achar, dahi, and sweets.' },
  { id: 2, name: 'Sattu Paratha Set', category: 'Veg Items', price: 329, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1200&auto=format&fit=crop', desc: 'Protein-rich roasted gram stuffing with curd and pickle.' },
  { id: 3, name: 'Mithila Mutton Curry', category: 'Non-Veg Items', price: 549, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop', desc: 'Slow-cooked aromatic mutton curry in house spice blend.' },
  { id: 4, name: 'Sel Roti Platter', category: 'Snacks', price: 239, image: 'https://images.unsplash.com/photo-1512058564366-c9e397a4f458?q=80&w=1200&auto=format&fit=crop', desc: 'Crisp outside, soft inside festive rice ring with chutneys.' },
  { id: 5, name: 'Masala Chiya', category: 'Drinks', price: 89, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=1200&auto=format&fit=crop', desc: 'Nepali spiced milk tea with cardamom and ginger.' },
  { id: 6, name: 'Thekua Delight', category: 'Desserts', price: 179, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop', desc: 'Traditional sweet biscuit served with rabri drizzle.' }
]

const categories = ['All', 'Mithila Thali', 'Veg Items', 'Non-Veg Items', 'Snacks', 'Drinks', 'Desserts']

export default function App() {
  const [dark, setDark] = useState(false)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])

  const filteredItems = useMemo(() => menuItems.filter(item => (filter === 'All' || item.category === filter) && item.name.toLowerCase().includes(search.toLowerCase())), [filter, search])

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(x => x.id === item.id)
      if (existing) return prev.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x)
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className={dark ? 'dark bg-mithila-dark text-white' : ''}>
      <div className="min-h-screen bg-mithila-cream dark:bg-mithila-dark">
        <header className="sticky top-0 z-50 glass">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="font-heading text-2xl font-bold text-mithila-maroon dark:text-mithila-gold">Mithila Thali Biratnagar</div>
            <div className="hidden md:flex gap-6 text-sm font-medium">
              {['Home','About','Menu','Gallery','Reservation','Reviews','Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} className="hover:text-mithila-orange transition">{x}</a>)}
            </div>
            <button onClick={() => setDark(!dark)} className="px-3 py-2 rounded-full bg-mithila-maroon text-white text-sm">{dark ? 'Light' : 'Dark'}</button>
          </nav>
        </header>

        <section id="home" className="pattern-bg min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] text-mithila-maroon dark:text-mithila-gold text-xs">Experience the authentic taste of Mithila</p>
              <h1 className="font-heading text-5xl md:text-6xl font-extrabold mt-4">Experience the Authentic Taste of Mithila</h1>
              <p className="mt-6 text-lg opacity-90">Enjoy curated traditional Mithila and Nepali dishes in a premium cultural dining space at Dudhfarm DDC, Koshi Highway, Biratnagar 56613.</p>
              <div className="mt-8 flex gap-4">
                <a href="#menu" className="px-6 py-3 bg-mithila-orange text-white rounded-full hover:scale-105 transition">Order Now</a>
                <a href="#reservation" className="px-6 py-3 border border-mithila-maroon rounded-full hover:bg-mithila-maroon hover:text-white transition">Book a Table</a>
              </div>
            </div>
            <img className="rounded-3xl shadow-2xl animate-float" src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop" alt="Traditional Nepali Thali" />
          </div>
        </section>

        <section id="about" className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-heading text-4xl mb-6">About Us</h2>
          <p>At Mithila Thali Biratnagar, we preserve generations of Mithila culinary heritage with homemade flavor, family hospitality, and festive ambiance inspired by Madhubani artistry.</p>
        </section>

        <section id="menu" className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-4xl mb-6">Our Menu</h2>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search food..." className="w-full mb-4 p-3 rounded-xl border"/>
            <div className="flex flex-wrap gap-2 mb-6">{categories.map(c => <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full ${filter===c ? 'bg-mithila-maroon text-white': 'bg-white dark:bg-zinc-800'}`}>{c}</button>)}</div>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredItems.map(item => <article key={item.id} className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow hover:-translate-y-1 transition"><img src={item.image} alt={item.name} className="h-44 w-full object-cover"/><div className="p-4"><h3 className="font-semibold text-xl">{item.name}</h3><p className="text-sm mt-2 opacity-80">{item.desc}</p><div className="mt-4 flex items-center justify-between"><span className="font-bold">NPR {item.price}</span><button onClick={() => addToCart(item)} className="px-4 py-2 bg-mithila-orange text-white rounded-lg">Add to Cart</button></div></div></article>)}
            </div>
          </div>
          <aside className="bg-white dark:bg-zinc-900 rounded-2xl p-5 h-fit sticky top-24">
            <h3 className="font-heading text-2xl mb-4">Order Summary</h3>
            {cart.length === 0 ? <p>No items selected.</p> : cart.map(i => <div key={i.id} className="flex justify-between py-2 text-sm"><span>{i.name} x {i.qty}</span><span>{i.price * i.qty}</span></div>)}
            <div className="border-t mt-4 pt-4 font-bold">Total: NPR {total}</div>
            <button className="w-full mt-4 py-3 rounded-xl bg-mithila-maroon text-white">Checkout</button>
          </aside>
        </section>

        <section id="gallery" className="max-w-7xl mx-auto px-4 py-20"><h2 className="font-heading text-4xl mb-6">Gallery</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[1,2,3,4,5,6,7,8].map(i => <img key={i} className="rounded-xl h-40 w-full object-cover" src={`https://picsum.photos/seed/mithila${i}/600/400`} alt="Gallery"/>)}</div></section>

        <section id="reservation" className="max-w-5xl mx-auto px-4 py-20"><h2 className="font-heading text-4xl mb-6">Book a Table</h2><form className="grid md:grid-cols-2 gap-4">{['Full Name','Phone Number','Date','Time','Number of Guests'].map(x => <input key={x} placeholder={x} className="p-3 rounded-xl border"/>)}<textarea placeholder="Special Request Message" className="md:col-span-2 p-3 rounded-xl border" rows="4"></textarea><button className="md:col-span-2 py-3 bg-mithila-orange text-white rounded-xl">Reserve Now</button></form></section>

        <section id="reviews" className="max-w-7xl mx-auto px-4 py-20"><h2 className="font-heading text-4xl mb-6">Customer Reviews</h2><div className="grid md:grid-cols-3 gap-4">{['Amazing authentic taste!','Premium ambiance and warm staff.','Best Mithila Thali in town.'].map((t,i)=><div key={i} className="bg-white dark:bg-zinc-900 p-5 rounded-xl">⭐⭐⭐⭐⭐<p className="mt-3">{t}</p></div>)}</div></section>

        <section id="contact" className="max-w-7xl mx-auto px-4 py-20"><h2 className="font-heading text-4xl mb-6">Contact</h2><div className="grid md:grid-cols-2 gap-6"><iframe title="map" className="w-full h-72 rounded-xl" src="https://maps.google.com/maps?q=Biratnagar%2056613&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe><div><p><strong>Address:</strong> Dudhfarm DDC, Koshi Highway, Biratnagar 56613</p><p><strong>Phone:</strong> 976-1041597</p><p><strong>Hours:</strong> 9:00 AM - 10:00 PM</p></div></div></section>

        <footer className="bg-mithila-maroon text-white py-10"><div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-4"><div><h3 className="font-heading text-2xl">Mithila Thali Biratnagar</h3><p>Experience the authentic taste of Mithila.</p></div><div><p>Quick Links</p><ul className="text-sm space-y-1 mt-2"><li>Home</li><li>Menu</li><li>Reservation</li></ul></div><div><input placeholder="Newsletter email" className="w-full p-2 rounded text-black"/></div></div><p className="text-center text-xs mt-6">© 2026 Mithila Thali Biratnagar. All rights reserved.</p></footer>

        <a href="https://wa.me/9779761041597" className="fixed bottom-6 right-6 bg-green-500 text-white px-4 py-3 rounded-full shadow-xl">WhatsApp</a>
      </div>
    </div>
  )
}
