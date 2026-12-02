import { useState } from 'react'
import { LogoMark } from '../components/Icon'
import { go } from '../lib/state'
import waterfall from '../assets/photos/waterfall.jpg'
import glacier from '../assets/photos/glacier-lagoon.jpg'
import golden from '../assets/photos/golden-circle.jpg'

// 🌸 Welcome screen: 3 photo slides, logo, Get Started + Log In
const slides = [waterfall, glacier, golden]

export function Welcome({ onLogin }: { onLogin: () => void }) {
  const [slide, setSlide] = useState(0)
  return (
    <main className="welcome" style={{ backgroundImage: `url(${slides[slide]})` }}>
      <div className="welcome-brand">
        <LogoMark className="logo-mark" />
        <p className="wordmark">PINK VIKING</p>
        <p className="tagline">ICELAND EXPERIENCES</p>
      </div>
      <h1 className="welcome-title">Private &amp; Small-Group<br />Tours in Iceland</h1>
      <div className="dots" role="tablist" aria-label="Photos">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot${i === slide ? ' on' : ''}`}
            onClick={() => setSlide(i)}
            role="tab"
            aria-selected={i === slide}
            aria-label={`Photo ${i + 1}`}
          />
        ))}
      </div>
      <div className="welcome-actions">
        <button className="btn btn-primary" onClick={() => go('home')}>Get Started</button>
        <button className="btn btn-outline" onClick={onLogin}>Log In</button>
      </div>
    </main>
  )
}
