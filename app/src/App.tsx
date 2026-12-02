import type { ReactNode } from 'react'
import { TabBar } from './components/TabBar'
import { findTour } from './data/tours'
import { useFavorites, useRoute, useToast } from './lib/state'
import { Home } from './screens/Home'
import { ComingSoon, FavoritesList, ToursList } from './screens/Lists'
import { TourDetail } from './screens/TourDetail'
import { Welcome } from './screens/Welcome'

export default function App() {
  const route = useRoute()
  const favorites = useFavorites()
  const toast = useToast()

  const [path, qs = ''] = route.split('?')
  const [page, param] = path.split('/')
  const query = new URLSearchParams(qs)

  let screen: ReactNode
  let tab: string | null = page

  switch (page) {
    case 'home':
      screen = <Home favorites={favorites} onSoon={toast.show} />
      break
    case 'tours':
      screen = <ToursList query={query} favorites={favorites} />
      break
    case 'favorites':
      screen = <FavoritesList favorites={favorites} />
      break
    case 'bookings':
      screen = <ComingSoon title="Bookings" text="Your upcoming and past trips will show here." />
      break
    case 'profile':
      screen = <ComingSoon title="Profile" text="Log in and account settings are coming soon." />
      break
    case 'tour': {
      const tour = param && findTour(param)
      tab = null
      screen = tour ? (
        <TourDetail key={tour.id} tour={tour} favorites={favorites} onSoon={toast.show} />
      ) : (
        <ComingSoon title="Tour not found" text="This tour doesn’t exist (yet)." />
      )
      break
    }
    default:
      tab = null
      screen = <Welcome onLogin={() => toast.show('Log in is coming soon')} />
  }

  return (
    <div className={`app${tab ? ' has-tabbar' : ''}`}>
      {screen}
      {tab && <TabBar active={tab} />}
      {toast.msg && <div className="toast" role="status">{toast.msg}</div>}
    </div>
  )
}
