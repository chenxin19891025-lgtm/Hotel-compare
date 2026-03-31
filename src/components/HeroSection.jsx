import { useState, useEffect, useRef } from 'react'
import { CITIES } from '../utils/mockData'

const PLATFORMS_DISPLAY = [
  { id: 'ctrip',   name: '携程',   icon: '✈️', color: '#4d94ff' },
  { id: 'meituan', name: '美团',   icon: '🍔', color: '#ffd700' },
  { id: 'fliggy',  name: '飞猪',   icon: '🐷', color: '#ff8040' },
  { id: 'qunar',   name: '去哪儿', icon: '🔍', color: '#00cc66' },
]

// Animated counter
function Counter({ target, prefix = '¥', suffix = '' }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start = 0
    const step = target / 40
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setValue(Math.round(start))
      if (start >= target) clearInterval(timer)
    }, 30)
    return () => clearInterval(timer)
  }, [target])
  return <span>{prefix}{value.toLocaleString()}{suffix}</span>
}

const TODAY = new Date().toISOString().split('T')[0]
const TOMORROW = new Date(Date.now() + 86400000).toISOString().split('T')[0]

export default function HeroSection({ onSearch }) {
  const [city, setCity] = useState('上海')
  const [checkIn, setCheckIn] = useState(TODAY)
  const [checkOut, setCheckOut] = useState(TOMORROW)
  const [guests, setGuests] = useState(1)
  const [cityDropdown, setCityDropdown] = useState(false)
  const [cityFilter, setCityFilter] = useState('')
  const cityRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (cityRef.current && !cityRef.current.contains(e.target)) {
        setCityDropdown(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch({ city, checkIn, checkOut, guests })
  }

  const filteredCities = CITIES.filter(c =>
    c.includes(cityFilter) || !cityFilter
  )

  const nights = Math.max(1, Math.round(
    (new Date(checkOut) - new Date(checkIn)) / 86400000
  ))

  return (
    <section className="hero-bg" style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative', zIndex: 1,
      padding: '80px 20px 60px',
    }}>
      {/* Background grid lines */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden',
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
      }} />

      {/* Top badge */}
      <div style={{
        animation: 'slideDown 0.6s ease-out',
        marginBottom: 24,
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'rgba(0,212,255,0.08)',
        border: '1px solid rgba(0,212,255,0.25)',
        borderRadius: 30, padding: '6px 18px',
        fontSize: 13, color: '#00d4ff', fontWeight: 600,
      }}>
        <span style={{ fontSize: 8, color: '#00ff88' }}>●</span>
        AI 驱动 · 全平台实时比价
        <span style={{
          background: 'linear-gradient(135deg,#00d4ff,#7b2ff7)',
          color: 'white', borderRadius: 10, padding: '1px 8px', fontSize: 11
        }}>NEW</span>
      </div>

      {/* Main heading */}
      <h1 style={{
        fontSize: 'clamp(2.5rem, 6vw, 5rem)',
        fontWeight: 900, textAlign: 'center', lineHeight: 1.1,
        marginBottom: 20, animation: 'slideUp 0.7s ease-out',
        letterSpacing: '-2px',
      }}>
        <span style={{
          background: 'linear-gradient(135deg, #e2e8f0, #94a3b8)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          一键对比
        </span>
        <br />
        <span style={{
          background: 'linear-gradient(135deg, #00d4ff 0%, #7b2ff7 50%, #ff6b35 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.3))',
        }}>
          全网最低价
        </span>
      </h1>

      <p style={{
        fontSize: 18, color: '#64748b', textAlign: 'center',
        maxWidth: 520, lineHeight: 1.7, marginBottom: 48,
        animation: 'slideUp 0.8s ease-out',
      }}>
        聚合携程、美团、飞猪、去哪儿等 <strong style={{ color: '#94a3b8' }}>10+ 主流平台</strong>，
        智能分析历史价格，帮你找到最佳预订时机
      </p>

      {/* Search card */}
      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: 900, animation: 'slideUp 0.9s ease-out' }}>
        <div className="glass-card" style={{
          padding: '28px 32px',
          boxShadow: '0 0 60px rgba(0,212,255,0.08), 0 40px 80px rgba(0,0,0,0.4)',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 0.7fr auto',
            gap: 16, alignItems: 'end',
          }}>
            {/* City */}
            <div style={{ position: 'relative' }} ref={cityRef}>
              <label style={{ display: 'block', fontSize: 11, color: '#475569', marginBottom: 6, fontWeight: 600, letterSpacing: 1 }}>
                目的地
              </label>
              <button
                type="button"
                onClick={() => setCityDropdown(v => !v)}
                className="glass-input"
                style={{
                  padding: '12px 16px', cursor: 'pointer', textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: 8,
                  fontSize: 16, fontWeight: 600, color: '#e2e8f0',
                  background: cityDropdown ? 'rgba(0,212,255,0.08)' : undefined,
                  borderColor: cityDropdown ? 'var(--primary)' : undefined,
                }}
              >
                <span>📍</span>
                {city}
                <span style={{ marginLeft: 'auto', fontSize: 12, color: '#475569' }}>▾</span>
              </button>
              {cityDropdown && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 200,
                  marginTop: 4, borderRadius: 12, overflow: 'hidden',
                  background: 'rgba(10,10,30,0.98)', backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(0,212,255,0.2)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                }}>
                  <div style={{ padding: 8 }}>
                    <input
                      className="glass-input"
                      placeholder="搜索城市..."
                      value={cityFilter}
                      onChange={e => setCityFilter(e.target.value)}
                      style={{ padding: '8px 12px', fontSize: 14 }}
                      autoFocus
                    />
                  </div>
                  <div style={{ maxHeight: 200, overflowY: 'auto', padding: '0 8px 8px' }}>
                    {filteredCities.map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => { setCity(c); setCityDropdown(false); setCityFilter('') }}
                        style={{
                          width: '100%', textAlign: 'left', padding: '9px 12px',
                          background: c === city ? 'rgba(0,212,255,0.12)' : 'transparent',
                          color: c === city ? '#00d4ff' : '#94a3b8',
                          border: 'none', borderRadius: 8, cursor: 'pointer',
                          fontSize: 14, fontWeight: c === city ? 600 : 400,
                          transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => { if (c !== city) e.target.style.background = 'rgba(255,255,255,0.05)' }}
                        onMouseLeave={e => { if (c !== city) e.target.style.background = 'transparent' }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Check-in */}
            <div>
              <label style={{ display: 'block', fontSize: 11, color: '#475569', marginBottom: 6, fontWeight: 600, letterSpacing: 1 }}>
                入住日期
              </label>
              <input
                type="date"
                className="glass-input"
                value={checkIn}
                min={TODAY}
                onChange={e => {
                  setCheckIn(e.target.value)
                  if (e.target.value >= checkOut) {
                    const next = new Date(e.target.value)
                    next.setDate(next.getDate() + 1)
                    setCheckOut(next.toISOString().split('T')[0])
                  }
                }}
                style={{ padding: '12px 14px', fontSize: 15, colorScheme: 'dark' }}
              />
            </div>

            {/* Check-out */}
            <div>
              <label style={{ display: 'block', fontSize: 11, color: '#475569', marginBottom: 6, fontWeight: 600, letterSpacing: 1 }}>
                退房日期
                <span style={{ color: '#00d4ff', marginLeft: 8, fontSize: 10, fontWeight: 400 }}>
                  共 {nights} 晚
                </span>
              </label>
              <input
                type="date"
                className="glass-input"
                value={checkOut}
                min={checkIn}
                onChange={e => setCheckOut(e.target.value)}
                style={{ padding: '12px 14px', fontSize: 15, colorScheme: 'dark' }}
              />
            </div>

            {/* Guests */}
            <div>
              <label style={{ display: 'block', fontSize: 11, color: '#475569', marginBottom: 6, fontWeight: 600, letterSpacing: 1 }}>
                入住人数
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <button
                  type="button"
                  onClick={() => setGuests(g => Math.max(1, g - 1))}
                  style={{
                    width: 36, height: 44, background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(0,212,255,0.15)', borderRadius: 8,
                    color: '#e2e8f0', fontSize: 18, cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >−</button>
                <span style={{
                  flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 600,
                  color: '#e2e8f0',
                }}>{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests(g => Math.min(10, g + 1))}
                  style={{
                    width: 36, height: 44, background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(0,212,255,0.15)', borderRadius: 8,
                    color: '#e2e8f0', fontSize: 18, cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >+</button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary"
              style={{
                padding: '13px 28px', fontSize: 16, fontWeight: 700,
                whiteSpace: 'nowrap', height: 44,
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              🔍 搜索比价
            </button>
          </div>

          {/* Platform badges */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, marginTop: 20,
            paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.05)',
            flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: 12, color: '#475569', marginRight: 4 }}>已接入平台：</span>
            {PLATFORMS_DISPLAY.map(p => (
              <span key={p.id} className={`platform-chip platform-${p.id}`}>
                {p.icon} {p.name}
              </span>
            ))}
            <span style={{ fontSize: 11, color: '#334155', marginLeft: 'auto' }}>
              + 酒店官网 · 艺龙 · 同程
            </span>
          </div>
        </div>
      </form>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: 40, marginTop: 48,
        animation: 'fadeIn 1.2s ease-out',
      }}>
        {[
          { label: '收录酒店', value: 2480000, suffix: '+' },
          { label: '今日比价次数', value: 143820, suffix: '' },
          { label: '用户平均节省', value: 287, prefix: '¥', suffix: '/晚' },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#00d4ff' }}>
              <Counter target={s.value} prefix={s.prefix || ''} suffix={s.suffix} />
            </div>
            <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: 30,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        animation: 'float 3s ease-in-out infinite',
        color: '#334155', fontSize: 12,
      }}>
        <span>向下滚动探索更多</span>
        <div style={{
          width: 24, height: 40, border: '2px solid rgba(0,212,255,0.2)',
          borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 6,
        }}>
          <div style={{
            width: 4, height: 8, background: '#00d4ff', borderRadius: 2,
            animation: 'float 1.5s ease-in-out infinite',
          }} />
        </div>
      </div>
    </section>
  )
}
