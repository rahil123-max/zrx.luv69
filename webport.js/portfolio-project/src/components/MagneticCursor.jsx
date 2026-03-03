import { useRef, useState, useEffect } from 'react'

export default function MagneticCursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const followerPos = useRef({ x: 0, y: 0 })
  const raf = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (!visible) setVisible(true)
    }
    window.addEventListener('mousemove', move)

    const animate = () => {
      followerPos.current.x += (pos.current.x - followerPos.current.x) * 0.12
      followerPos.current.y += (pos.current.y - followerPos.current.y) * 0.12
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${followerPos.current.x - 18}px, ${followerPos.current.y - 18}px)`
      }
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)

    const handleMagnetic = (e) => {
      const btn = e.currentTarget
      const rect = btn.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) * 0.3
      const dy = (e.clientY - cy) * 0.3
      btn.style.transform = `translate(${dx}px, ${dy}px)`
      if (followerRef.current)
        followerRef.current.style.transform = `translate(${followerPos.current.x - 18}px, ${followerPos.current.y - 18}px) scale(1.6)`
    }

    const handleMagneticLeave = (e) => {
      e.currentTarget.style.transform = ''
      if (followerRef.current)
        followerRef.current.style.transform = `translate(${followerPos.current.x - 18}px, ${followerPos.current.y - 18}px) scale(1)`
    }

    const btns = document.querySelectorAll('[data-magnetic]')
    btns.forEach((b) => {
      b.addEventListener('mousemove', handleMagnetic)
      b.addEventListener('mouseleave', handleMagneticLeave)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        style={{
          position: 'fixed', top: 0, left: 0, width: 8, height: 8,
          borderRadius: '50%', background: 'rgba(255,255,255,0.9)',
          pointerEvents: 'none', zIndex: 9999, mixBlendMode: 'difference',
          opacity: visible ? 1 : 0, transition: 'opacity 0.3s',
          willChange: 'transform',
        }}
      />
      <div
        ref={followerRef}
        style={{
          position: 'fixed', top: 0, left: 0, width: 36, height: 36,
          borderRadius: '50%', border: '1px solid rgba(255,255,255,0.25)',
          pointerEvents: 'none', zIndex: 9998,
          opacity: visible ? 1 : 0, transition: 'opacity 0.3s, transform 0.1s',
          willChange: 'transform',
        }}
      />
    </>
  )
}
