// 🗺️ Sample tour data, taken from the blueprint mockups.
// ⚠️ Replace with real Pink Viking content (pinkviking.is) before launch.
import type { IconName } from '../components/Icon'
import goldenCircle from '../assets/photos/golden-circle.jpg'
import glacierLagoon from '../assets/photos/glacier-lagoon.jpg'
import waterfall from '../assets/photos/waterfall.jpg'

export type Category = 'day' | 'multi-day' | 'private' | 'film'

export const categories: { id: Category; label: string; icon: IconName }[] = [
  { id: 'day', label: 'Day Tours', icon: 'sunrise' },
  { id: 'multi-day', label: 'Multi-Day Tours', icon: 'calendar' },
  { id: 'private', label: 'Private Tours', icon: 'gem' },
  { id: 'film', label: 'Film Support', icon: 'film' },
]

export type Tour = {
  id: string
  name: string
  category: Category
  duration: string
  group: string
  priceFromISK: number
  description: string
  images: string[]
  highlights: { label: string; icon: IconName }[]
  itinerary: string[]
  included: string[]
  goodToKnow: string[]
  popular: boolean
}

export const tours: Tour[] = [
  {
    id: 'golden-circle',
    name: 'Golden Circle Tour',
    category: 'day',
    duration: '~ 8 hours',
    group: 'Small group',
    priceFromISK: 19900,
    description:
      'Iceland’s classic loop: the rift valley at Þingvellir, the erupting Strokkur geyser and the mighty Gullfoss waterfall.',
    images: [goldenCircle, waterfall],
    highlights: [
      { label: 'National park', icon: 'landmark' },
      { label: 'Geysers', icon: 'geyser' },
      { label: 'Waterfalls', icon: 'waterfall' },
      { label: 'Scenic stops', icon: 'gem' },
    ],
    itinerary: ['Pick-up in Reykjavík', 'Þingvellir National Park', 'Geysir geothermal area', 'Gullfoss waterfall', 'Return to Reykjavík'],
    included: [],
    goodToKnow: [],
    popular: true,
  },
  {
    id: 'south-coast-glacier-lagoon',
    name: 'South Coast & Glacier Lagoon',
    category: 'day',
    duration: '~ 10–11 hours',
    group: 'Small group (max 8)',
    priceFromISK: 24900,
    description:
      'Waterfalls, black sand beaches, and the stunning Jökulsárlón Glacier Lagoon – a full-day adventure along Iceland’s dramatic south coast.',
    images: [glacierLagoon, waterfall],
    highlights: [
      { label: 'Waterfalls', icon: 'waterfall' },
      { label: 'Glacier lagoon', icon: 'glacier' },
      { label: 'Black sand beach', icon: 'waves' },
      { label: 'Scenic stops', icon: 'gem' },
    ],
    itinerary: ['Pick-up in Reykjavík', 'Seljalandsfoss & Skógafoss waterfalls', 'Reynisfjara black sand beach', 'Jökulsárlón Glacier Lagoon', 'Return to Reykjavík'],
    included: [],
    goodToKnow: [],
    popular: true,
  },
]

export const formatISK = (n: number) => `${n.toLocaleString('en-US')} ISK`
export const findTour = (id: string) => tours.find((t) => t.id === id)
