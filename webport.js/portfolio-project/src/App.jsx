import { useState, useEffect, useRef } from 'react'
import MagneticCursor from './components/MagneticCursor'
import KnotScene from './components/KnotScene'
import Reveal from './components/Reveal'
import GhostBtn from './components/GhostBtn'

const WORKS = [
  { num: '01', title: 'Meridian', cat: 'Brand Identity', year: '2024' },
  { num: '02', title: 'Solstice', cat: 'Creative Direction', year: '2024' },
  { num: '03', title: 'Vanta', cat: 'Digital Experience', year: '2023' },
  { num: '04', title: 'Cipher', cat: 'Motion Design', year: '2023' },
]

const SERVICES = [
  {
    title: 'Brand',
    desc: 'Identity systems, visual language, and strategic positioning for discerning brands.',
  },
  {
    title: 'Direction',
    desc: 'Creative oversight across campaigns, lookbooks, and editorial projects.',
  },
  {
    title: 'Digital',
    desc: 'Immersive web experiences, motion, and interactive design.',
  },
]

export default function App() {
  const scrollRef = useRef(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => setScrollY(el.scrollTop)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,300;1,400&family=DM+Sans:wght@300;400&display=swap"
        rel="stylesheet"
      />

      <MagneticCursor />

      {/* Grain overlay */}
      <div
        style={{
          position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.032, mixBlendMode: 'overlay',
        }}
      />

      {/* Scroll container */}
      <div
        ref={scrollRef}
        style={{
          position: 'fixed', inset: 0, overflowY: 'scroll',
          background: '#0b0b0f', zIndex: 2,
        }}
      >
        {/* ── NAV ── */}
        <nav
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '28px 60px',
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            backdropFilter: 'blur(12px)',
            background: 'rgba(11,11,15,0.6)',
          }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
              fontSize: 22, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.05em',
            }}
          >
            A·R
          </span>
          <div style={{ display: 'flex', gap: 40 }}>
            {['Work', 'About', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                data-magnetic
                style={{
                  fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
              >
                {l}
              </a>
            ))}
          </div>
        </nav>

        {/* ── HERO ── */}
        <section
          style={{
            position: 'relative', height: '100vh',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <div className="bg-word" style={{ bottom: '10%', left: '-2%', transform: `translateY(${scrollY * 0.15}px)` }}>
            PROFILE
          </div>

          <div
            style={{
              position: 'absolute', inset: 0,
              transform: `translateY(${scrollY * 0.25}px)`,
              transition: 'transform 0.1s linear',
            }}
          >
            <KnotScene />
          </div>

          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse 50% 55% at 50% 50%, rgba(180,180,255,0.04) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 40px' }}>
            <div
              style={{
                fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)', marginBottom: 28,
                animation: 'fadeInUp 1.2s cubic-bezier(.16,1,.3,1) 0.2s both',
              }}
            >
              Creative Director &amp; Designer
            </div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontWeight: 300,
                fontSize: 'clamp(52px, 8vw, 110px)', lineHeight: 1.05,
                color: 'rgba(255,255,255,0.92)', letterSpacing: '-0.01em',
                marginBottom: 36,
                animation: 'fadeInUp 1.2s cubic-bezier(.16,1,.3,1) 0.4s both',
              }}
            >
              Arielle<br />Renaud
            </h1>
            <div style={{ animation: 'fadeInUp 1.2s cubic-bezier(.16,1,.3,1) 0.7s both' }}>
              <GhostBtn href="#work">View Selected Work</GhostBtn>
            </div>
          </div>

          <div
            style={{
              position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
              animation: 'fadeInUp 1s cubic-bezier(.16,1,.3,1) 1.2s both',
              opacity: Math.max(0, 1 - scrollY / 200),
            }}
          >
            <span style={{ fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)' }}>
              Scroll
            </span>
            <div
              style={{
                width: 1, height: 50,
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)',
                animation: 'scrollLine 2s ease infinite',
              }}
            />
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section
          id="about"
          style={{ padding: '140px 60px', maxWidth: 1100, margin: '0 auto', position: 'relative' }}
        >
          <div className="hairline" style={{ marginBottom: 80 }} />
          <div className="bg-word" style={{ top: 60, right: '-5%', opacity: 0.02 }}>VISION</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 80, alignItems: 'start' }}>
            <Reveal>
              <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 24 }}>
                About
              </div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
                  fontSize: 'clamp(32px, 4vw, 50px)', lineHeight: 1.2,
                  color: 'rgba(255,255,255,0.88)', fontWeight: 300,
                }}
              >
                Form follows<br />feeling.
              </div>
            </Reveal>
            <Reveal delay={150}>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: 'rgba(255,255,255,0.45)', marginBottom: 28, maxWidth: 520 }}>
                A multidisciplinary creative working at the intersection of brand, motion, and digital experience. I believe the most powerful design is the kind that makes you feel before you think — quiet, deliberate, unforgettable.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: 'rgba(255,255,255,0.3)', maxWidth: 520 }}>
                Based in Paris. Available for select collaborations worldwide.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── WORK ── */}
        <section
          id="work"
          style={{ padding: '80px 60px 160px', maxWidth: 1100, margin: '0 auto', position: 'relative' }}
        >
          <div className="hairline" style={{ marginBottom: 80 }} />
          <div className="bg-word" style={{ top: 0, left: '-4%' }}>WORK</div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
            <Reveal>
              <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: 16 }}>
                Selected Projects
              </div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
                  fontSize: 'clamp(28px, 3.5vw, 44px)', color: 'rgba(255,255,255,0.88)', fontWeight: 300,
                }}
              >
                2023 — 2024
              </div>
            </Reveal>
          </div>

          {WORKS.map((w, i) => (
            <Reveal key={w.num} delay={i * 80}>
              <div className="work-row">
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em' }}>{w.num}</span>
                <span
                  className="work-title"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
                    fontSize: 'clamp(24px, 3vw, 38px)', color: 'rgba(255,255,255,0.75)',
                    transition: 'color 0.4s', fontWeight: 300,
                  }}
                >
                  {w.title}
                </span>
                <span style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.22)' }}>
                  {w.cat}
                </span>
                <span
                  className="work-arrow"
                  style={{
                    fontSize: 18, color: 'rgba(255,255,255,0.5)',
                    opacity: 0, transform: 'translateX(-10px)',
                    transition: 'all 0.4s cubic-bezier(.16,1,.3,1)',
                  }}
                >
                  →
                </span>
              </div>
            </Reveal>
          ))}
        </section>

        {/* ── SERVICES ── */}
        <section style={{ padding: '80px 60px 160px', maxWidth: 1100, margin: '0 auto' }}>
          <div className="hairline" style={{ marginBottom: 80 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div style={{ padding: '56px 40px', borderLeft: '1px solid rgba(255,255,255,0.07)' }}>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
                      fontSize: 32, color: 'rgba(255,255,255,0.85)', marginBottom: 20, fontWeight: 300,
                    }}
                  >
                    {s.title}
                  </div>
                  <p style={{ fontSize: 13, lineHeight: 1.85, color: 'rgba(255,255,255,0.3)', maxWidth: 260 }}>
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section
          id="contact"
          style={{
            padding: '80px 60px 200px', maxWidth: 1100, margin: '0 auto',
            textAlign: 'center', position: 'relative', overflow: 'hidden',
          }}
        >
          <div className="hairline" style={{ marginBottom: 120 }} />
          <div className="bg-word" style={{ top: '20%', left: '50%', transform: 'translateX(-50%)' }}>CONTACT</div>
          <Reveal>
            <div style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)', marginBottom: 32 }}>
              Get In Touch
            </div>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
                fontSize: 'clamp(38px, 6vw, 80px)', color: 'rgba(255,255,255,0.88)',
                fontWeight: 300, lineHeight: 1.1, marginBottom: 60,
              }}
            >
              Let's create<br />something rare.
            </div>
          </Reveal>
          <Reveal delay={200}>
            <GhostBtn href="mailto:hello@arielle.co">hello@arielle.co</GhostBtn>
          </Reveal>
        </section>

        {/* ── FOOTER ── */}
        <footer
          style={{
            padding: '32px 60px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em' }}>
            © 2024 Arielle Renaud
          </span>
          <div style={{ display: 'flex', gap: 32 }}>
            {['Instagram', 'LinkedIn', 'Behance'].map((s) => (
              <a
                key={s}
                href="#"
                data-magnetic
                style={{
                  fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.2)', textDecoration: 'none', transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.2)')}
              >
                {s}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </>
  )
}
