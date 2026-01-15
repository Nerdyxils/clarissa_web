import { useEffect } from 'react'
import slantLogo from './assets/clarissa_Arokodare_slant.png'
import mainLogo from './assets/logo.png'
import heroPortrait from './assets/portrait.PNG'
import missionPhoto from './assets/artist_images/IMG_2929.PNG'
import pressPhoto from './assets/artist_images/IMG_2923.PNG'
import songCover from './assets/song_cover.png'
import './App.css'

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <img src={mainLogo} alt="Clarissa Arokodare logo" />
            <div>
              <p className="brand-title">Clarissa Arokodare</p>
              <p className="brand-subtitle">Zeeoefem Ltd</p>
            </div>
          </div>
          <nav className="nav">
            <a href="#music">Music</a>
            <a href="#story">Story</a>
            <a href="#mission">Mission</a>
            <a href="#press">Media</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text reveal">
              <p className="eyebrow">American Soul · Nigerian Heart</p>
              <h1>Changing the Narrative Through Melody and Mercy.</h1>
              <p className="lead">
                Clarissa Arokodare: American Songwriter. Nigerian Heart.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#music">
                  Listen to “Rise Again”
                </a>
                <a className="btn btn-outline" href="#mission">
                  Explore the Mission
                </a>
              </div>
              <p className="hero-note">
                Global sound, grounded in hope — bridging New York sophistication
                with Nigerian warmth.
              </p>
            </div>
            <div className="hero-visual reveal">
              <div className="image-frame">
                <img
                  src={heroPortrait}
                  alt="Clarissa Arokodare studio portrait"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="music" className="section section-muted">
          <div className="container">
            <div className="section-header reveal">
              <p className="eyebrow">The Music</p>
              <h2>Media Center</h2>
              <p>
                “Rise Again Nigeria” is a song of hope, healing, and rising
                together.
              </p>
            </div>

            <div className="media-grid reveal">
              <div className="media-card">
                <div className="cover-card">
                  <div className="cover-wrap">
                    <img
                      src={songCover}
                      alt="Rise Again song cover"
                      className="cover-image"
                    />
                    <span className="cover-badge">Coming to Spotify soon</span>
                  </div>
                </div>
                <p className="media-label">Spotify</p>
              </div>
              <div className="media-card">
                <div className="cover-card">
                  <img
                    src={songCover}
                    alt="Rise Again song cover"
                    className="cover-image"
                  />
                  <a
                    className="btn btn-primary"
                    href="https://music.apple.com/us/song/rise-again/1866811009"
                  >
                    Listen on Apple Music
                  </a>
                </div>
                <p className="media-label">Apple Music</p>
              </div>
              <div className="media-card">
                <div className="interview-card">
                  <div className="interview-embed">
                    <iframe
                      src="https://www.youtube.com/embed/eK5fNO1fziA"
                      title="Hope in Melody—an Inspirational Chat with Rise Again Nigeria Songwriter"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <a
                    className="btn btn-outline"
                    href="https://youtu.be/eK5fNO1fziA?si=IFPRCoUndNtyzab5"
                  >
                    Watch on YouTube
                  </a>
                </div>
                <p className="media-label">
                  “Hope in Melody—an Inspirational Chat with Rise Again Nigeria
                  Songwriter.”
                </p>
              </div>
            </div>

            <blockquote className="lyric highlight reveal">
              “We are bent but not broken; we are bruised but not beaten.”
            </blockquote>
          </div>
        </section>

        <section id="story" className="section">
          <div className="container split-grid">
            <div className="reveal">
              <p className="eyebrow">The Story</p>
              <h2>Clarissa Zoe Arokodare: American Soul, Nigerian Heart.</h2>
              <p>
                Born in the Caribbean and raised in the vibrant energy of New
                York City, Clarissa Zoe Arokodare built a distinguished
                professional foundation dedicated to service. For years, she
                worked in mental health, substance abuse, and HIV services,
                committing her career to supporting vulnerable communities and
                fostering healing.
              </p>
              <p>
                Her life took a transformative turn upon meeting her husband,
                Emmanuel Arokodare, a Nigerian who she jokingly admits
                “kidnapped her heart,” compelling her to cross the ocean to
                collect it. Prior to her first visit, Clarissa was bombarded
                with fear-based narratives about Nigeria, leading her to hire a
                private investigator before travel. However, her experience on
                the ground was a revelation.
              </p>
            </div>
            <div className="story-card reveal">
              <h3>What She Witnessed</h3>
              <p>
                Having now visited over 12 states across four separate trips—from
                the bustling streets of Lagos that remind her of NYC to the
                serene tourism assets of Ekiti State—she discovered a nation
                vastly different from its global media portrayal. She
                encountered a country filled with warmth, deep intellect, and
                community-oriented people.
              </p>
              <p>
                Inspired by the resilience and strength she witnessed firsthand,
                Clarissa felt compelled to use her voice to change the negative
                narrative. This inspiration birthed her single, “Rise Again,” a
                song about hope, healing, and rising together.
              </p>
              <p className="story-note">
                She now embraces local favorites like Efo Riro, Egusi, and
                Pounded Yam, and finds joy in poetry, cooking, and travel.
              </p>
            </div>
          </div>
        </section>

        <section id="mission" className="section section-accent">
          <div className="container mission-grid">
            <div className="reveal">
              <p className="eyebrow">The Mission</p>
              <h2>Zeeoefem Ltd &amp; NGO Vision</h2>
              <p>
                Through her company, Zeeoefem Ltd, Clarissa is bridging her
                humanitarian background with her artistic mission.
              </p>
              <p className="mission-belief">
                “Education is key to building a better future for everyone and
                creating a better world.”
              </p>
              <div className="mission-tags">
                <span>Empowerment</span>
                <span>Child-focused education</span>
                <span>Community resilience</span>
              </div>
            </div>
            <div className="mission-card reveal">
              <h3>Advocacy &amp; Events</h3>
              <p>
                The NGO focus centers on empowering and educating young children,
                advocating for a “blanketed” education system in Nigeria that
                reaches every community with equity and care.
              </p>
              <div className="image-placeholder small">
                <img
                  src={missionPhoto}
                  alt="Clarissa Arokodare at a community event"
                />
              </div>
              <p className="mission-note">
                Charity showcases, school partnerships, and storytelling
                initiatives are currently in development.
              </p>
            </div>
          </div>
        </section>

        <section id="press" className="section">
          <div className="container">
            <div className="section-header reveal">
              <p className="eyebrow">Media &amp; Press</p>
              <h2>Featured Press</h2>
              <p>
                The Ekiti State Bureau of Tourism highlighted Clarissa’s visit
                to Ikogosi Warm Springs and Arinta Waterfalls, spotlighting her
                commitment to celebrating Nigeria’s natural beauty and
                hospitality.
              </p>
            </div>
            <div className="press-grid reveal">
              <div className="press-card">
                <h3>Ekiti Tourism Spotlight</h3>
                <p>
                  The press release notes her admiration for Ekiti’s serene
                  landscapes, and how her visit reflects a growing global
                  interest in Nigeria’s tourism potential.
                </p>
                <p className="press-quote">
                  “Nigeria is safe. Nigeria is beautiful. Nigeria is rising
                  beyond imagination.”
                </p>
              </div>
              <div className="press-card">
                <h3>Global Narrative Shift</h3>
                <p>
                  Clarissa’s journey underscores a wider call to uplift
                  resilient stories and amplify the country’s cultural warmth,
                  innovation, and community spirit.
                </p>
                <div className="image-placeholder small">
                  <img
                    src={pressPhoto}
                    alt="Clarissa Arokodare press feature"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand footer-brand">
              <img src={mainLogo} alt="Clarissa Arokodare logo" />
              <div>
                <p className="brand-title">Clarissa Arokodare</p>
                <p className="brand-subtitle">Zeeoefem Ltd</p>
              </div>
            </div>
            <p className="footer-note">
              Booking inquiries:{' '}
              <a href="mailto:bookings@zeeoefem.com">
                bookings@zeeoefem.com
              </a>
            </p>
          </div>
          <div>
            <h4>Socials</h4>
            <div className="socials">
              <a
                className="social-link"
                href="https://www.tiktok.com/@poeticburd1"
              >
                <span className="social-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M12 4v10.5a3.5 3.5 0 1 1-2.3-3.3"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M12 4c1.2 2.4 3.4 3.8 6 3.9"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </span>
                TikTok
              </a>
              <a
                className="social-link"
                href="https://www.facebook.com/p/Clarissa-Brown-100088303303292/"
              >
                <span className="social-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                Facebook
              </a>
              <a className="social-link" href="https://www.instagram.com/rissab4u/">
                <span className="social-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect
                      x="4"
                      y="4"
                      width="16"
                      height="16"
                      rx="5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <circle cx="17" cy="7" r="1" fill="currentColor" />
                  </svg>
                </span>
                Instagram
              </a>
            </div>
          </div>
          <div>
            <h4>Join the Movement of Hope</h4>
            <p className="footer-note">
              Stay updated on music releases, advocacy projects, and community
              events.
            </p>
            <div className="footer-creatives">
              <div className="footer-card">
                <p className="footer-card-label">Listen Now</p>
                <p>“Rise Again” is a global hymn of hope.</p>
                <a className="footer-link" href="#music">
                  Explore the music
                </a>
              </div>
              <div className="footer-card">
                <p className="footer-card-label">Mission Focus</p>
                <p>Education-first initiatives for young children.</p>
                <a className="footer-link" href="#mission">
                  Support the vision
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className="footer-bottom">
          © 2026 Clarissa Arokodare · Zeeoefem Ltd. All rights reserved. · Built
          by{' '}
          <a href="https://brandgoto.com/" className="footer-credit">
            BrandGoto
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
