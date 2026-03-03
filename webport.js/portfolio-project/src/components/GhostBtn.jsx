export default function GhostBtn({ children, href = '#' }) {
  return (
    <a
      href={href}
      data-magnetic
      style={{
        display: 'inline-block',
        padding: '14px 36px',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: 999,
        color: 'rgba(255,255,255,0.75)',
        fontSize: 12,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        textDecoration: 'none',
        transition: 'all 0.5s cubic-bezier(.16,1,.3,1)',
        cursor: 'none',
        position: 'relative',
        background: 'transparent',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'
        e.currentTarget.style.color = 'rgba(255,255,255,1)'
        e.currentTarget.style.boxShadow =
          '0 0 28px rgba(255,255,255,0.08), inset 0 0 28px rgba(255,255,255,0.03)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
        e.currentTarget.style.color = 'rgba(255,255,255,0.75)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {children}
    </a>
  )
}
