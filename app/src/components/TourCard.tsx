import { formatISK, type Tour } from '../data/tours'
import { go, type Favorites } from '../lib/state'
import { Icon } from './Icon'

export function TourCard({ tour, favorites }: { tour: Tour; favorites: Favorites }) {
  const fav = favorites.has(tour.id)
  return (
    <article className="tour-card">
      <button className="open" onClick={() => go(`tour/${tour.id}`)} aria-label={`Open ${tour.name}`}>
        <img src={tour.images[0]} alt="" />
        <div className="body">
          <h3>{tour.name}</h3>
          <div className="meta">
            <span><Icon name="clock" size={17} />{tour.duration}</span>
            <span><Icon name="users" size={17} />{tour.group.replace(/ \(.*\)/, '')}</span>
            <span className="price">From {formatISK(tour.priceFromISK)}</span>
          </div>
        </div>
      </button>
      <button
        className={`icon-btn fav${fav ? ' on' : ''}`}
        onClick={() => favorites.toggle(tour.id)}
        aria-pressed={fav}
        aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
      >
        <Icon name="heart" size={26} filled={fav} />
      </button>
    </article>
  )
}
