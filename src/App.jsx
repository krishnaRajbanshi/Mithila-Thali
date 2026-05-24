import { useEffect, useMemo, useState } from 'react'

const navLinks = ['Home', 'About', 'Menu', 'Ordering', 'Gallery', 'Reservation', 'Reviews', 'Contact']

const menuItems = [
  { id: 1, name: 'Rajwadi Mithila Thali', category: 'Mithila Thali', price: 799, image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=1200&auto=format&fit=crop', description: 'Grand traditional platter with bhat, dal, 4 seasonal tarkari, papad, achar, dahi and dessert.' },
  { id: 2, name: 'Janakpur Special Thali', category: 'Mithila Thali', price: 649, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200&auto=format&fit=crop', description: 'Balanced authentic thali with ghee rice, mixed dal, aloo chokha and homemade chutneys.' },
  { id: 3, name: 'Sattu Stuffed Paratha', category: 'Veg Items', price: 299, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1200&auto=format&fit=crop', description: 'Rustic Mithila-style sattu filling, served with curd, mint chutney and pickle.' },
  { id: 4, name: 'Kathal Masala', category: 'Veg Items', price: 349, image: 'https://images.unsplash.com/photo-1631452180539-96aca7d48617?q=80&w=1200&auto=format&fit=crop', description: 'Young jackfruit cooked slowly with mustard oil, tomatoes, and traditional masalas.' },
  { id: 5, name: 'Desi Chicken Curry', category: 'Non-Veg Items', price: 529, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop', description: 'Village-style chicken curry with roasted spices and smoky flavor.' },
  { id: 6, name: 'Mithila Mutton Kadhai', category: 'Non-Veg Items', price: 649, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop', description: 'Bone-in mutton tossed with peppers, onions and aromatic house masala.' },
  { id: 7, name: 'Sel Roti Basket', category: 'Snacks', price: 249, image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?q=80&w=1200&auto=format&fit=crop', description: 'Festive Nepali sel roti served with aloo achar and tomato chutney.' },
  { id: 8, name: 'Aloo Chop Platter', category: 'Snacks', price: 219, image: 'https://images.unsplash.com/photo-1512058564366-c9e397a4f458?q=80&w=1200&auto=format&fit=crop', description: 'Crispy fried potato patties, onion salad and spicy imli dip.' },
  { id: 9, name: 'Masala Chiya', category: 'Drinks', price: 99, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=1200&auto=format&fit=crop', description: 'Warm milk tea infused with ginger, cardamom and black pepper.' },
  { id: 10, name: 'Mango Lassi', category: 'Drinks', price: 179, image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=1200&auto=format&fit=crop', description: 'Creamy chilled yogurt drink made with ripe mango pulp.' },
  { id: 11, name: 'Thekua & Rabri', category: 'Desserts', price: 189, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop', description: 'Mithila festival sweet paired with saffron rabri drizzle.' },
  { id: 12, name: 'Kheer Puri', category: 'Desserts', price: 199, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=1200&auto=format&fit=crop', description: 'Silky rice pudding with mini puris and chopped pistachios.' }
]

const categories = ['All', 'Mithila Thali', 'Veg Items', 'Non-Veg Items', 'Snacks', 'Drinks', 'Desserts']

const testimonials = [
  { name: 'Anita Jha', text: 'Authentic Mithila flavors and excellent hospitality. The thali feels homemade and festive.', rating: 5 },
  { name: 'Ramesh Yadav', text: 'Beautiful interior with Madhubani motifs. Great place for family dinner in Biratnagar.', rating: 5 },
  { name: 'Sita Mandal', text: 'Loved the Sel Roti and Mutton Kadhai. Service was quick and staff were friendly.', rating: 4 }
]

const stats = [
  { label: 'Happy Guests', value: 12000 },
  { label: 'Signature Dishes', value: 60 },
  { label: 'Years of Heritage', value: 18 },
  { label: 'Avg. Rating', value: 4.8 }
]

function Counter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1200
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [target])

  return <>{typeof target === 'number' && target < 10 ? target : count}{suffix}</>
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState([])
  const [activeReview, setActiveReview] = useState(0)
  const [showTopButton, setShowTopButton] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  useEffect(() => {
    const onScroll = () => setShowTopButton(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filteredMenu = useMemo(
    () => menuItems.filter(
      (item) => (selectedCategory === 'All' || item.category === selectedCategory)
        && item.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    [selectedCategory, searchQuery]
  )

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id)
      if (existing) {
        return prev.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry)
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id, delta) => {
    setCart((prev) => prev
      .map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)
    )
  }

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <div className="bg-mithila-cream text-mithila-dark transition-colors duration-300 dark:bg-mithila-dark dark:text-mithila-cream">
      <header className="sticky top-0 z-50 border-b border-mithila-gold/30 bg-white/80 backdrop-blur-lg dark:bg-black/45">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="font-heading text-xl font-bold md:text-2xl">Mithila Thali Biratnagar</div>
          <div className="hidden items-center gap-6 text-sm md:flex">
            {navLinks.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-mithila-orange">{link}</a>)}
          </div>
          <div className="flex gap-2">
            <button onClick={() => setDarkMode((prev) => !prev)} className="rounded-full bg-mithila-maroon px-3 py-2 text-xs text-white">{darkMode ? 'Light' : 'Dark'}</button>
            <button className="rounded-full border border-mithila-maroon px-3 py-2 text-xs md:hidden" onClick={() => setMobileMenuOpen((prev) => !prev)}>Menu</button>
          </div>
        </nav>
        {mobileMenuOpen && <div className="grid gap-2 border-t border-mithila-gold/20 px-4 py-3 md:hidden">{navLinks.map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}>{link}</a>)}</div>}
      </header>

      <section id="home" className="mithila-hero-pattern relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-mithila-maroon/85 via-mithila-maroon/65 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-24 md:grid-cols-2">
          <div className="text-white">
            <p className="mb-2 text-xs uppercase tracking-[0.35em] text-mithila-gold">Traditional Mithila & Nepali Food</p>
            <h1 className="font-heading text-5xl leading-tight md:text-6xl">Experience the Authentic Taste of Mithila</h1>
            <p className="mt-6 max-w-xl text-base text-white/90 md:text-lg">Discover soulful recipes, festive thalis, and heartfelt hospitality at Dudhfarm DDC, Koshi Highway, Biratnagar 56613.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ordering" className="rounded-full bg-mithila-orange px-6 py-3 font-medium text-white transition hover:scale-105">Order Now</a>
              <a href="#reservation" className="rounded-full border border-mithila-gold bg-white/10 px-6 py-3 font-medium text-white transition hover:bg-white/20">Book a Table</a>
            </div>
          </div>
          <div className="animate-float rounded-3xl border border-white/30 bg-white/10 p-3 backdrop-blur-sm">
            <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop" alt="Traditional thali platter" className="h-[480px] w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-12 md:grid-cols-4">
        {stats.map((item) => <div key={item.label} className="rounded-2xl border border-mithila-gold/30 bg-white p-5 text-center dark:bg-zinc-900"><p className="font-heading text-3xl text-mithila-maroon dark:text-mithila-gold"><Counter target={item.value} suffix={item.label === 'Avg. Rating' ? '/5' : '+'} /></p><p className="mt-2 text-sm">{item.label}</p></div>)}
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2">
        <img className="h-96 w-full rounded-3xl object-cover" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop" alt="Restaurant ambiance" />
        <div>
          <h2 className="font-heading text-4xl">Our Mithila Story</h2>
          <p className="mt-4 text-sm leading-7">Mithila Thali Biratnagar celebrates heritage cuisine inspired by family kitchens of Mithila. Our chefs blend seasonal ingredients, homemade masalas, and timeless recipes to create comforting meals and festive dining memories.</p>
          <div className="mt-5 rounded-2xl border border-mithila-gold/30 bg-white p-4 dark:bg-zinc-900">
            <h3 className="font-semibold">Chef Introduction</h3>
            <p className="mt-2 text-sm">Led by Chef Ramji Jha, our culinary team focuses on authentic taste, balanced spices, and meticulous traditional presentation.</p>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-heading text-4xl">Menu Highlights</h2>
        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search dishes..." className="w-full rounded-xl border border-mithila-gold/30 bg-white p-3 text-sm outline-none dark:bg-zinc-900 md:max-w-sm" />
          <div className="flex flex-wrap gap-2">{categories.map((category) => <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full px-4 py-2 text-sm transition ${selectedCategory === category ? 'bg-mithila-maroon text-white' : 'bg-white dark:bg-zinc-900'}`}>{category}</button>)}</div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMenu.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl border border-mithila-gold/20 bg-white shadow-sm transition hover:-translate-y-1 dark:bg-zinc-900">
              <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-4">
                <p className="text-xs uppercase text-mithila-orange">{item.category}</p>
                <h3 className="mt-1 font-semibold">{item.name}</h3>
                <p className="mt-2 text-sm opacity-80">{item.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold">NPR {item.price}</span>
                  <button onClick={() => addToCart(item)} className="rounded-lg bg-mithila-orange px-3 py-2 text-sm text-white">Add to Cart</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ordering" className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="font-heading text-4xl">Online Food Ordering</h2>
          <p className="mt-3 text-sm">Select your items and customize quantity for a smooth checkout experience.</p>
        </div>
        <aside className="rounded-2xl border border-mithila-gold/20 bg-white p-5 dark:bg-zinc-900">
          <h3 className="font-heading text-2xl">Order Summary</h3>
          <div className="mt-4 space-y-3">
            {cart.length === 0 && <p className="text-sm opacity-70">No items selected yet.</p>}
            {cart.map((item) => (
              <div key={item.id} className="rounded-xl border border-mithila-gold/20 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.name}</span>
                  <span>NPR {item.price * item.quantity}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="rounded bg-mithila-maroon px-2 py-1 text-xs text-white">-</button>
                  <span className="text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="rounded bg-mithila-maroon px-2 py-1 text-xs text-white">+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-mithila-gold/20 pt-4 font-semibold">Total: NPR {cartTotal}</div>
          <button className="mt-4 w-full rounded-xl bg-mithila-maroon py-3 text-white">Checkout</button>
        </aside>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-heading text-4xl">Gallery</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {['1562967916-eb82221dfb92', '1414235077428-338989a2e8c0', '1555396273-367ea4eb4db5', '1555244162-803834f70033', '1517248135467-4c7edcad34c4', '1504674900247-0877df9cc836', '1466978913421-dad2ebd01d17', '1540189549336-e6e99c3679fe'].map((id) => (
            <img key={id} src={`https://images.unsplash.com/photo-${id}?q=80&w=900&auto=format&fit=crop`} alt="Mithila restaurant gallery" className="h-48 w-full rounded-2xl object-cover transition hover:scale-[1.03]" />
          ))}
        </div>
      </section>

      <section id="reservation" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="font-heading text-4xl">Reserve Your Table</h2>
        <form className="mt-6 grid gap-4 rounded-2xl border border-mithila-gold/20 bg-white p-6 dark:bg-zinc-900 md:grid-cols-2">
          {['Full Name', 'Phone Number', 'Date', 'Time', 'Number of Guests'].map((field) => <input key={field} placeholder={field} className="rounded-xl border border-mithila-gold/30 p-3 text-sm dark:bg-zinc-950" />)}
          <textarea placeholder="Special Request Message" rows="4" className="rounded-xl border border-mithila-gold/30 p-3 text-sm dark:bg-zinc-950 md:col-span-2" />
          <button className="rounded-xl bg-mithila-orange py-3 text-white md:col-span-2">Book Reservation</button>
        </form>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-heading text-4xl">Customer Reviews</h2>
        <div className="mt-6 rounded-2xl border border-mithila-gold/20 bg-white p-6 dark:bg-zinc-900">
          <p>{'⭐'.repeat(testimonials[activeReview].rating)}</p>
          <p className="mt-3 text-lg">“{testimonials[activeReview].text}”</p>
          <p className="mt-3 text-sm opacity-70">— {testimonials[activeReview].name}</p>
          <div className="mt-5 flex gap-2">
            {testimonials.map((entry, index) => <button key={entry.name} onClick={() => setActiveReview(index)} className={`h-2.5 w-8 rounded-full ${activeReview === index ? 'bg-mithila-maroon' : 'bg-mithila-gold/30'}`} />)}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-heading text-4xl">Contact & Visit</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <iframe title="Mithila Thali Biratnagar map" className="h-80 w-full rounded-2xl border-0" src="https://maps.google.com/maps?q=Dudhfarm%20DDC%20Koshi%20Highway%20Biratnagar%2056613&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" />
          <div className="rounded-2xl border border-mithila-gold/20 bg-white p-5 dark:bg-zinc-900">
            <p><strong>Address:</strong> Dudhfarm DDC, Koshi Highway, Biratnagar 56613</p>
            <p className="mt-2"><strong>Contact:</strong> 976-1041597</p>
            <p className="mt-2"><strong>Email:</strong> hello@mithilathali.com</p>
            <p className="mt-2"><strong>Opening Hours:</strong> 9:00 AM – 10:30 PM</p>
          </div>
        </div>
      </section>

      <footer className="bg-mithila-maroon py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
          <div><h3 className="font-heading text-2xl">Mithila Thali Biratnagar</h3><p className="mt-2 text-sm text-white/85">Experience the authentic taste of Mithila.</p></div>
          <div><h4 className="font-semibold">Quick Links</h4><ul className="mt-2 space-y-1 text-sm text-white/85"><li>Home</li><li>Menu</li><li>Reservation</li><li>Contact</li></ul></div>
          <div><h4 className="font-semibold">Newsletter</h4><input placeholder="Enter your email" className="mt-3 w-full rounded-lg p-2 text-sm text-black" /></div>
        </div>
        <p className="mt-8 text-center text-xs text-white/80">© 2026 Mithila Thali Biratnagar. All rights reserved.</p>
      </footer>

      <a href="https://wa.me/9779761041597" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 rounded-full bg-green-500 px-4 py-3 text-sm font-medium text-white shadow-xl">WhatsApp</a>
      {showTopButton && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-20 right-6 rounded-full bg-mithila-maroon px-4 py-3 text-sm text-white">Top ↑</button>}
    </div>
  )
}
