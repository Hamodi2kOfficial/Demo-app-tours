import { useState } from 'react'
import { Icon, LogoMark } from '../components/Icon'
import { TourCard } from '../components/TourCard'
import { categories, tours } from '../data/tours'
import { go, type Favorites } from '../lib/state'
import aurora from '../assets/photos/aurora.jpg'

// 🏠 Home: header, aurora hero, search, categories, Popular Tours
export function Home({ favorites, onSoon }: { favorites: Favorites; onSoon: (m: string) => void }) {
  const [q, setQ] = useState('')
  const popular = tours.filter((t) => t.popular)

  return (
    <main>
      <div className="home-top">
        <header className="app-header">
          <LogoMark className="logo-mark" />
          <span className="brand">PINK VIKING</span>
          <button className="icon-btn" aria-label="Notifications" onClick={() => onSoon('Notifications are coming soon')}>
            <Icon name="bell" size={24} />
          </button>
          <button className="icon-btn" aria-label="Favorites" onClick={() => go('favorites')}>
            <Icon name="heart" size={24} />
          </button>
        </header>
        <section className="hero" style={{ backgroundImage: `url(${aurora})` }}>
          <h1>Explore Iceland with Pink Viking</h1>
          <p>Private tours, multi-day adventures and unique local experiences.</p>
        </section>
      </div>

      <form
        className="search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          go(`tours?q=${encodeURIComponent(q.trim())}`)
        }}
      >
        <Icon name="search" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Find a tour (e.g. Golden Circle)"
          aria-label="Find a tour"
        />
        <button type="button" className="icon-btn" aria-label="Filters" onClick={() => go('tours')}>
          <Icon name="sliders" />
        </button>
      </form>

      <nav className="categories" aria-label="Tour categories">
        {categories.map((c) => (
          <button key={c.id} className="category" onClick={() => go(`tours?cat=${c.id}`)}>
            <Icon name={c.icon} size={30} />
            {c.label}
          </button>
        ))}
      </nav>

      <div className="section-head">
        <h2>Popular Tours</h2>
        <button className="link-btn" onClick={() => go('tours')}>
          See all <Icon name="chevronRight" size={16} />
        </button>
      </div>
      <div className="card-list">
        {popular.map((t) => (
          <TourCard key={t.id} tour={t} favorites={favorites} />
        ))}
      </div>
    </main>
  )
}
