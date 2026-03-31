import { useState } from 'react'
import { PLATFORMS } from '../utils/mockData'

const STARS = ['', '★', '★★', '★★★', '★★★★', '★★★★★']
const CATEGORY_COLORS = {
  '豪华型': '#ffd700',
  '舒适型': '#00d4ff',
  '经济型': '#00ff88',
}

export default function HotelCard({ hotel, onSelect, index }) {
  const [imgError, setImgError] = useState(false)
  const platforms = Object.entries(PLATFORMS)

  const delay = `${index * 0.08}s`

  return (
    <div
      className="glass-card animated-border"
      onClick={() => onSelect(hotel)}
      style={{
        cursor: 'pointer', overflow: 'hidden',
        animation: `slideUp 0.5s ease-out ${delay} both`,
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 180, overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
        {!imgError ? (
          <img
            src={hotel.image}
            alt={hotel.name}
            onError={() => setImgError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => { e.target.style.transform = 'scale(1.05)' }}
            onMouseLeave={e => { e.target.style.transform = 'scale(1)' }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%',
            background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(123,47,247,0.1))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 48,
          }}>🏨</div>
        )}
        {/* Overlay gradient */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 80,
          background: 'linear-gradient(transparent, rgba(5,5,16,0.9))',
        }} />
        {/* Tags */}
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
          {hotel.tags.includes('hot') && <span className="tag-badge hot">🔥 热门</span>}
          {hotel.tags.includes('new') && <span className="tag-badge new">✨ 新上线</span>}
          {hotel.tags.includes('discount') && <span className="tag-badge discount">🏷 特惠</span>}
        </div>
        {/* Category */}
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(5,5,16,0.8)', backdropFilter: 'blur(10px)',
          border: `1px solid ${CATEGORY_COLORS[hotel.category] || '#475569'}33`,
          color: CATEGORY_COLORS[hotel.category] || '#475569',
          borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600,
        }}>
          {hotel.category}
        </div>
        {/* Stars on bottom */}
        <div style={{ position: 'absolute', bottom: 10, left: 14 }}>
          <span className="stars" style={{ fontSize: 12 }}>{STARS[hotel.stars]}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '16px 18px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Name + rating */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0', lineHeight: 1.3, flex: 1, marginRight: 8 }}>
            {hotel.name}
          </h3>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0,
            background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: 8, padding: '4px 8px',
          }}>
            <span style={{ color: '#ffd700', fontSize: 12 }}>★</span>
            <span style={{ color: '#00d4ff', fontWeight: 700, fontSize: 14 }}>{hotel.rating}</span>
          </div>
        </div>

        {/* Address */}
        <p style={{ fontSize: 12, color: '#475569', display: 'flex', gap: 4 }}>
          <span>📍</span> {hotel.address} · {hotel.distance}
        </p>

        {/* Amenities */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {hotel.amenities.slice(0, 3).map(a => (
            <span key={a} style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 6, padding: '2px 8px', fontSize: 11, color: '#64748b',
            }}>{a}</span>
          ))}
          {hotel.amenities.length > 3 && (
            <span style={{ fontSize: 11, color: '#334155' }}>+{hotel.amenities.length - 3}</span>
          )}
        </div>

        {/* Divider */}
        <div className="section-divider" />

        {/* Platform prices */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {platforms.map(([pId, pInfo]) => {
            const price = hotel.prices[pId]
            const isBest = pId === hotel.bestPlatform
            return (
              <div
                key={pId}
                className={isBest ? 'price-best' : ''}
                style={{
                  padding: '7px 10px',
                  borderRadius: 10,
                  background: isBest ? undefined : 'rgba(255,255,255,0.03)',
                  border: isBest ? undefined : '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 11, color: pInfo.textColor, fontWeight: 600 }}>
                  {pInfo.icon} {pInfo.name}
                </span>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    fontSize: 15, fontWeight: 800,
                    color: isBest ? '#00ff88' : '#e2e8f0',
                  }}>
                    ¥{price}
                  </span>
                  {isBest && (
                    <div style={{ fontSize: 9, color: '#00ff88', textAlign: 'right', marginTop: -2 }}>最低价</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Savings row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginTop: 2,
        }}>
          <span style={{ fontSize: 12, color: '#334155' }}>
            {hotel.reviews.toLocaleString()} 条点评
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {hotel.savings > 0 && (
              <span style={{
                fontSize: 11, color: '#00ff88',
                background: 'rgba(0,255,136,0.08)',
                border: '1px solid rgba(0,255,136,0.2)',
                borderRadius: 6, padding: '2px 8px',
              }}>
                最多省 ¥{hotel.savings}
              </span>
            )}
            <button
              className="btn-primary"
              style={{ fontSize: 13, padding: '6px 14px' }}
              onClick={e => { e.stopPropagation(); onSelect(hotel) }}
            >
              查看详情 →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
