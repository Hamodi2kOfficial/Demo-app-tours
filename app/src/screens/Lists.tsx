import { TourCard } from '../components/TourCard'
import { categories, tours, type Category } from '../data/tours'
import { go, type Favorites } from '../lib/state'

// 🧭 Tours list with category chips and search text
export function ToursList({ query, favorites }: { query: URLSearchParams; favorites: Favorites }) {
  const cat = query.get('cat') as Category | null
  const q = (query.get('q') ?? '').toLowerCase()
  const list = tours.filter(
    (t) => (!cat || t.category === cat) && (!q || `${t.name} ${t.description}`.toLowerCase().includes(q)),
  )
  const setCat = (c: Category | null) => go(c ? `tours?cat=${c}` : 'tours')

  return (
    <main>
      <div className="page-head"><h1>Tours</h1></div>
      <div className="chips" role="group" aria-label="Filter by category">
        <button className={`chip${!cat ? ' on' : ''}`} onClick={() => setCat(null)}>All</button>
        {categories.map((c) => (
          <button key={c.id} className={`chip${cat === c.id ? ' on' : ''}`} onClick={() => setCat(c.id)}>{c.label}</button>
        ))}
      </div>
      {q && <p style={{ padding: '4px 18px 0', color: 'var(--muted)' }}>Results for “{query.get('q')}”</p>}
      <div className="card-list" style={{ paddingTop: 12 }}>
        {list.map((t) => <TourCard key={t.id} tour={t} favorites={favorites} />)}
      </div>
      {!list.length && (
        <div className="empty"><strong>No tours here yet</strong>More Pink Viking tours will be added soon.</div>
      )}
    </main>
  )
}

// ❤️ Saved tours
export function FavoritesList({ favorites }: { favorites: Favorites }) {
  const list = tours.filter((t) => favorites.has(t.id))
  return (
    <main>
      <div className="page-head"><h1>Favorites</h1></div>
      <div className="card-list" style={{ paddingTop: 12 }}>
        {list.map((t) => <TourCard key={t.id} tour={t} favorites={favorites} />)}
      </div>
      {!list.length && (
        <div className="empty"><strong>No favorites yet</strong>Tap the heart on a tour to save it here.</div>
      )}
    </main>
  )
}

// 🕐 Pages that come in a later build step
export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <main>
      <div className="page-head"><h1>{title}</h1></div>
      <div className="empty"><strong>Coming soon</strong>{text}</div>
    </main>
  )
}
