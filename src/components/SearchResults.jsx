import { useState, useEffect } from 'react'
import HotelCard from './HotelCard'
import { generateHotels } from '../utils/mockData'

const SORT_OPTIONS = [
  { id: 'price_asc', label: '价格从低到高' },
  { id: 'price_desc', label: '价格从高到低' },
  { id: 'rating', label: '评分最高' },
  { id: 'savings', label: '省钱最多' },
]

const CATEGORIES = ['全部', '豪华型', '舒适型', '经济型']

function SkeletonCard() {
  return (
    <div className="glass-card" style={{ overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: 180, borderRadius: '16px 16px 0 0' }} />
      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="skeleton" style={{ height: 20, width: '70%' }} />
        <div className="skeleton" style={{ height: 14, width: '50%' }} />
        <div style={{ display: 'flex', gap: 6 }}>
          {[60, 70, 55].map((w, i) => (
            <div key={i} className="skeleton" style={{ height: 22, width: w }} />
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="skeleton" style={{ height: 40 }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SearchResults({ query, onHotelSelect, onBack }) {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('price_asc')
  const [category, setCategory] = useState('全部')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(9999)

  useEffect(() => {
    setLoading(true)
    // Simulate network delay
    const timer = setTimeout(() => {
      const data = generateHotels(
        query?.city || '上海',
        query?.checkIn,
        query?.checkOut,
        query?.guests
      )
      setHotels(data)
      setLoading(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [query])

  const filtered = hotels
    .filter(h => category === '全部' || h.category === category)
    .filter(h => h.minPrice >= minPrice && h.minPrice <= maxPrice)

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price_asc') return a.minPrice - b.minPrice
    if (sort === 'price_desc') return b.minPrice - a.minPrice
    if (sort === 'rating') return b.rating - a.rating
    if (sort === 'savings') return b.savings - a.savings
    return 0
  })

  const nights = query?.checkIn && query?.checkOut
    ? Math.max(1, Math.round((new Date(query.checkOut) - new Date(query.checkIn)) / 86400000))
    : 1

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1, paddingTop: 80 }}>
      {/* Header bar */}
      <div style={{
        position: 'sticky', top: 64, zIndex: 50,
        background: 'rgba(5,5,16,0.9)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,212,255,0.1)',
        padding: '14px 32px',
        display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
      }}>
        {/* Back + title */}
        <button
          onClick={onBack}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#94a3b8', borderRadius: 8, padding: '6px 14px',
            cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          ← 返回
        </button>

        <div>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>
            {query?.city}
          </span>
          <span style={{ fontSize: 13, color: '#475569', marginLeft: 10 }}>
            {query?.checkIn} → {query?.checkOut} · {nights}晚 · {query?.guests}位
          </span>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {/* Category filter */}
          <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: '5px 14px', borderRadius: 7, border: 'none', cursor: 'pointer',
                  fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
                  background: category === cat
                    ? 'linear-gradient(135deg,#00d4ff,#7b2ff7)'
                    : 'transparent',
                  color: category === cat ? 'white' : '#64748b',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,212,255,0.15)',
              color: '#94a3b8', borderRadius: 8, padding: '6px 12px', fontSize: 13,
              cursor: 'pointer', outline: 'none',
            }}
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.id} value={o.id} style={{ background: '#0a0a1e' }}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 24px', display: 'flex', gap: 28 }}>
        {/* Sidebar filters */}
        <aside style={{ width: 240, flexShrink: 0 }}>
          <div className="glass-card" style={{ padding: 20, position: 'sticky', top: 140 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', marginBottom: 16 }}>
              🎛 筛选条件
            </h3>

            {/* Price range */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, color: '#64748b', display: 'block', marginBottom: 10, fontWeight: 600 }}>
                价格范围（每晚）
              </label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="number"
                  value={minPrice}
                  onChange={e => setMinPrice(Number(e.target.value))}
                  placeholder="最低"
                  className="glass-input"
                  style={{ padding: '8px 10px', fontSize: 13, width: '50%' }}
                />
                <span style={{ color: '#475569', fontSize: 12 }}>~</span>
                <input
                  type="number"
                  value={maxPrice === 9999 ? '' : maxPrice}
                  onChange={e => setMaxPrice(e.target.value ? Number(e.target.value) : 9999)}
                  placeholder="最高"
                  className="glass-input"
                  style={{ padding: '8px 10px', fontSize: 13, width: '50%' }}
                />
              </div>
              {/* Quick presets */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                {[['不限', 0, 9999], ['¥300以下', 0, 300], ['¥300-800', 300, 800], ['¥800以上', 800, 9999]].map(([label, min, max]) => (
                  <button
                    key={label}
                    onClick={() => { setMinPrice(min); setMaxPrice(max) }}
                    style={{
                      background: minPrice === min && maxPrice === max ? 'rgba(0,212,255,0.12)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${minPrice === min && maxPrice === max ? 'rgba(0,212,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
                      color: minPrice === min && maxPrice === max ? '#00d4ff' : '#64748b',
                      borderRadius: 6, padding: '4px 8px', fontSize: 11, cursor: 'pointer',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stars filter */}
            <div>
              <label style={{ fontSize: 12, color: '#64748b', display: 'block', marginBottom: 10, fontWeight: 600 }}>
                星级
              </label>
              <div style={{ display: 'flex', gap: 6 }}>
                {[3, 4, 5].map(star => (
                  <button key={star} style={{
                    flex: 1, padding: '8px 4px', borderRadius: 8, cursor: 'pointer',
                    background: 'rgba(255,215,0,0.06)', border: '1px solid rgba(255,215,0,0.15)',
                    color: '#ffd700', fontSize: 12, fontWeight: 600,
                  }}>
                    {'★'.repeat(star)}
                  </button>
                ))}
              </div>
            </div>

            {/* Result count */}
            <div style={{
              marginTop: 20, paddingTop: 16,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              fontSize: 12, color: '#475569', textAlign: 'center',
            }}>
              找到 <span style={{ color: '#00d4ff', fontWeight: 700 }}>{sorted.length}</span> 家酒店
            </div>
          </div>
        </aside>

        {/* Hotel grid */}
        <main style={{ flex: 1 }}>
          {/* Best deal banner */}
          {!loading && sorted.length > 0 && (
            <div style={{
              background: 'linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,212,255,0.06))',
              border: '1px solid rgba(0,255,136,0.2)',
              borderRadius: 12, padding: '12px 20px',
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20,
              animation: 'fadeIn 0.5s ease-out',
            }}>
              <span style={{ fontSize: 20 }}>💡</span>
              <span style={{ fontSize: 13, color: '#94a3b8' }}>
                <strong style={{ color: '#00ff88' }}>最佳选择：</strong>
                {sorted[0]?.name} 在
                <strong style={{ color: '#00d4ff' }}> {sorted[0]?.bestPlatform === 'ctrip' ? '携程' : sorted[0]?.bestPlatform === 'meituan' ? '美团' : sorted[0]?.bestPlatform === 'fliggy' ? '飞猪' : '去哪儿'} </strong>
                上仅售 <strong style={{ color: '#00ff88' }}>¥{sorted[0]?.minPrice}</strong>/晚，
                比最贵平台省 ¥{sorted[0]?.savings}
              </span>
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 20,
          }}>
            {loading
              ? Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)
              : sorted.map((hotel, i) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  index={i}
                  onSelect={onHotelSelect}
                />
              ))
            }
          </div>

          {!loading && sorted.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: '#475569' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🏚</div>
              <p style={{ fontSize: 16 }}>没有找到符合条件的酒店</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>试试调整筛选条件</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
