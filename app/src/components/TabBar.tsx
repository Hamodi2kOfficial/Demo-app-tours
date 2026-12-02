import { go } from '../lib/state'
import { Icon, type IconName } from './Icon'

const tabs: { id: string; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'tours', label: 'Tours', icon: 'compass' },
  { id: 'bookings', label: 'Bookings', icon: 'calendar' },
  { id: 'favorites', label: 'Favorites', icon: 'heart' },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

export function TabBar({ active }: { active: string }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`tab${active === t.id ? ' on' : ''}`}
          onClick={() => go(t.id)}
          aria-current={active === t.id ? 'page' : undefined}
        >
          <Icon name={t.icon} size={24} filled={active === t.id && t.id === 'home'} />
          {t.label}
        </button>
      ))}
    </nav>
  )
}
