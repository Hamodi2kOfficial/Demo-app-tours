import { useState } from 'react'
import { Icon, type IconName } from '../components/Icon'
import { formatISK, type Tour } from '../data/tours'
import type { Favorites } from '../lib/state'

// 🧊 Tour page: gallery, facts, highlights, fold-out sections, Book Tour bar
export function TourDetail({ tour, favorites, onSoon }: { tour: Tour; favorites: Favorites; onSoon: (m: string) => void }) {
  const [img, setImg] = useState(0)
  const [open, setOpen] = useState<string | null>(null)
  const fav = favorites.has(tour.id)

  const share = async () => {
    const data = { title: tour.name, url: window.location.href }
    try {
      if (navigator.share) await navigator.share(data)
      else {
        await navigator.clipboard.writeText(data.url)
        onSoon('Link copied')
      }
    } catch {
      /* user closed the share sheet */
    }
  }

  const sections: { id: string; title: string; icon: IconName; items: string[]; ordered?: boolean }[] = [
    { id: 'itinerary', title: 'Itinerary', icon: 'calendar', items: tour.itinerary, ordered: true },
    { id: 'included', title: 'What’s included', icon: 'info', items: tour.included },
    { id: 'good', title: 'Good to know', icon: 'info', items: tour.goodToKnow },
  ]

  return (
    <main className="detail">
      <div className="gallery">
        <img src={tour.images[img]} alt={tour.name} />
        <div className="gallery-bar">
          <button className="icon-btn" aria-label="Back" onClick={() => history.length > 1 ? history.back() : (location.hash = '/home')}>
            <Icon name="back" size={26} />
          </button>
          <button className="icon-btn" aria-label="Share" onClick={share}>
            <Icon name="share" size={24} />
          </button>
          <button
            className={`icon-btn${fav ? ' on' : ''}`}
            aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
            aria-pressed={fav}
            onClick={() => favorites.toggle(tour.id)}
          >
            <Icon name="heart" size={26} filled={fav} />
          </button>
        </div>
        {tour.images.length > 1 && (
          <div className="dots" role="tablist" aria-label="Photos">
            {tour.images.map((_, i) => (
              <button key={i} className={`dot${i === img ? ' on' : ''}`} onClick={() => setImg(i)} role="tab" aria-selected={i === img} aria-label={`Photo ${i + 1}`} />
            ))}
          </div>
        )}
      </div>

      <div className="sheet">
        <h1>{tour.name}</h1>
        <div className="meta">
          <span><Icon name="clock" size={18} />{tour.duration}</span>
          <span><Icon name="users" size={18} />{tour.group}</span>
        </div>
        <p className="lead">{tour.description}</p>

        <ul className="highlights" aria-label="Highlights" style={{ listStyle: 'none', padding: 0 }}>
          {tour.highlights.map((h) => (
            <li key={h.label} className="highlight">
              <Icon name={h.icon} size={28} />
              {h.label}
            </li>
          ))}
        </ul>

        <div className="accordion">
          {sections.map((s) => {
            const isOpen = open === s.id
            const List = s.ordered ? 'ol' : 'ul'
            return (
              <div className="acc-item" key={s.id}>
                <button className="acc-head" aria-expanded={isOpen} aria-controls={`acc-${s.id}`} onClick={() => setOpen(isOpen ? null : s.id)}>
                  <Icon name={s.icon} />
                  {s.title}
                  <span className="chev"><Icon name="chevronDown" /></span>
                </button>
                {isOpen && (
                  <div className="acc-body" id={`acc-${s.id}`}>
                    {s.items.length ? (
                      <List>{s.items.map((i) => <li key={i}>{i}</li>)}</List>
                    ) : (
                      <p className="note">To be added from Pink Viking’s tour info.</p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="book-bar">
        <div className="from">
          From
          <span className="amount">{formatISK(tour.priceFromISK)}</span>
        </div>
        <button className="btn btn-primary" onClick={() => onSoon('Booking is coming in the next step')}>Book Tour</button>
      </div>
    </main>
  )
}
