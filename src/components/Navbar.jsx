import { useState, useEffect } from 'react'

export default function Navbar({ onLogoClick }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(5,5,16,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,212,255,0.1)' : '1px solid transparent',
        padding: '0 24px',
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      {/* Logo */}
      <button
        onClick={onLogoClick}
        style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'none', border: 'none', cursor: 'pointer',
        }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #00d4ff, #7b2ff7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
          boxShadow: '0 0 15px rgba(0,212,255,0.4)',
        }}>
          🏨
        </div>
        <span style={{
          fontSize: 18, fontWeight: 800, letterSpacing: '-0.5px',
          background: 'linear-gradient(135deg, #00d4ff, #7b2ff7)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          慧订酒店
        </span>
      </button>

      {/* Center: live ticker */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'rgba(0,212,255,0.06)',
        border: '1px solid rgba(0,212,255,0.15)',
        borderRadius: 20, padding: '4px 14px',
        fontSize: 12, color: '#94a3b8',
      }}>
        <span style={{ color: '#00ff88', fontSize: 8 }}>●</span>
        实时比价中 · 已为用户节省
        <span style={{ color: '#00d4ff', fontWeight: 700 }}>¥2,847,350</span>
      </div>

      {/* Right: nav links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {['酒店比价', '历史价格', '使用指南'].map(item => (
          <button key={item} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#94a3b8', fontSize: 14, fontWeight: 500,
            padding: '6px 12px', borderRadius: 8,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.target.style.color = '#00d4ff'; e.target.style.background = 'rgba(0,212,255,0.08)' }}
            onMouseLeave={e => { e.target.style.color = '#94a3b8'; e.target.style.background = 'none' }}
          >
            {item}
          </button>
        ))}
        <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 14 }}>
          免费试用
        </button>
      </div>
    </nav>
  )
}
