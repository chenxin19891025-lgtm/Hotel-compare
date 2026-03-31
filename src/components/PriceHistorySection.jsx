import { useState, useEffect, useRef } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend, Area, AreaChart
} from 'recharts'
import { PLATFORMS, generateAllPriceHistory, analyzePriceTrend, calcPriceStats } from '../utils/mockData'

const PLATFORM_COLORS = {
  ctrip:   '#4d94ff',
  meituan: '#ffd700',
  fliggy:  '#ff8040',
  qunar:   '#00cc66',
}

const RANGE_OPTIONS = [
  { label: '7天',  days: 7  },
  { label: '30天', days: 30 },
  { label: '60天', days: 60 },
  { label: '90天', days: 90 },
]

// Animated number
function AnimatedPrice({ value }) {
  const [displayed, setDisplayed] = useState(value)
  const prev = useRef(value)

  useEffect(() => {
    if (prev.current === value) return
    const start = prev.current
    const diff = value - start
    const steps = 20
    let i = 0
    const timer = setInterval(() => {
      i++
      setDisplayed(Math.round(start + diff * (i / steps)))
      if (i >= steps) { clearInterval(timer); prev.current = value }
    }, 20)
    return () => clearInterval(timer)
  }, [value])

  return <>{displayed.toLocaleString()}</>
}

// Custom recharts tooltip
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip" style={{ minWidth: 180 }}>
      <p style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>{label}</p>
      {payload
        .filter(p => p.value)
        .sort((a, b) => a.value - b.value)
        .map(p => (
          <div key={p.dataKey} style={{
            display: 'flex', justifyContent: 'space-between', gap: 16,
            marginBottom: 4, alignItems: 'center',
          }}>
            <span style={{ color: p.color, fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
              {PLATFORMS[p.dataKey]?.name}
            </span>
            <span style={{ color: '#e2e8f0', fontWeight: 700, fontSize: 14 }}>
              ¥{p.value?.toLocaleString()}
            </span>
          </div>
        ))}
    </div>
  )
}

export default function PriceHistorySection({ hotel, onBack }) {
  const [range, setRange] = useState(30)
  const [activePlatforms, setActivePlatforms] = useState(Object.keys(PLATFORMS))
  const [allHistory, setAllHistory] = useState(null)
  const [chartData, setChartData] = useState([])
  const [highlightedPlatform, setHighlightedPlatform] = useState(null)

  useEffect(() => {
    const history = generateAllPriceHistory(hotel)
    setAllHistory(history)
  }, [hotel])

  useEffect(() => {
    if (!allHistory) return
    // Build chart data: merge all platforms by date
    const referenceHistory = allHistory[Object.keys(allHistory)[0]]
    const sliced = referenceHistory.slice(-range)

    const merged = sliced.map(({ date }) => {
      const row = { date: date.slice(5) } // MM-DD
      Object.keys(allHistory).forEach(pId => {
        const entry = allHistory[pId].find(h => h.date === date)
        row[pId] = entry?.price || null
      })
      return row
    })
    setChartData(merged)
  }, [allHistory, range])

  const togglePlatform = (pId) => {
    setActivePlatforms(prev =>
      prev.includes(pId)
        ? prev.length > 1 ? prev.filter(p => p !== pId) : prev
        : [...prev, pId]
    )
  }

  const priceStats = {}
  if (allHistory) {
    Object.keys(PLATFORMS).forEach(pId => {
      priceStats[pId] = calcPriceStats(allHistory[pId].slice(-range))
    })
  }

  const trendData = {}
  if (allHistory) {
    Object.keys(PLATFORMS).forEach(pId => {
      trendData[pId] = analyzePriceTrend(allHistory[pId])
    })
  }

  const today = new Date().toISOString().split('T')[0].slice(5)

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1, paddingTop: 80 }}>
      {/* Back button */}
      <div style={{
        position: 'sticky', top: 64, zIndex: 50,
        background: 'rgba(5,5,16,0.92)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,212,255,0.1)',
        padding: '12px 32px', display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <button onClick={onBack} style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: '#94a3b8', borderRadius: 8, padding: '6px 14px',
          cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6,
        }}>
          ← 返回搜索结果
        </button>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#e2e8f0' }}>
          {hotel.name}
          <span style={{ color: '#475569', fontWeight: 400, marginLeft: 10, fontSize: 13 }}>
            价格详情 & 历史趋势
          </span>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>

        {/* Hotel hero row */}
        <div className="glass-card" style={{
          display: 'flex', gap: 24, padding: 24, marginBottom: 28,
          animation: 'slideUp 0.5s ease-out',
        }}>
          <img
            src={hotel.image}
            alt={hotel.name}
            style={{ width: 200, height: 140, objectFit: 'cover', borderRadius: 12, flexShrink: 0 }}
            onError={e => { e.target.style.display = 'none' }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#e2e8f0' }}>{hotel.name}</h1>
              <span className="stars" style={{ fontSize: 14 }}>{'★'.repeat(hotel.stars)}</span>
              <span style={{
                background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)',
                color: '#00d4ff', borderRadius: 8, padding: '3px 10px', fontSize: 13, fontWeight: 700,
              }}>
                ★ {hotel.rating}
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 14 }}>
              📍 {hotel.address} · {hotel.distance}
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {hotel.amenities.map(a => (
                <span key={a} style={{
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 6, padding: '3px 10px', fontSize: 12, color: '#64748b',
                }}>{a}</span>
              ))}
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ color: '#64748b', fontSize: 12, marginBottom: 4 }}>今日最低价</div>
            <div style={{ fontSize: 36, fontWeight: 900, color: '#00ff88', lineHeight: 1 }}>
              ¥<AnimatedPrice value={hotel.minPrice} />
            </div>
            <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>
              在 {PLATFORMS[hotel.bestPlatform]?.name}
            </div>
            <div style={{
              marginTop: 10, fontSize: 12,
              color: '#00ff88', background: 'rgba(0,255,136,0.08)',
              border: '1px solid rgba(0,255,136,0.2)',
              borderRadius: 8, padding: '4px 12px',
            }}>
              💰 最多省 ¥{hotel.savings} ({hotel.savingsPercent}%)
            </div>
          </div>
        </div>

        {/* ======================== SECTION 1: Horizontal Compare ======================== */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{
            fontSize: 20, fontWeight: 800, color: '#e2e8f0', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{
              background: 'linear-gradient(135deg,#00d4ff,#7b2ff7)',
              borderRadius: 8, padding: '4px 10px', fontSize: 12,
            }}>横向比价</span>
            今日各平台价格对比
          </h2>

          {/* Price comparison cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 20 }}>
            {Object.entries(PLATFORMS).map(([pId, pInfo]) => {
              const price = hotel.prices[pId]
              const isBest = pId === hotel.bestPlatform
              const isWorst = price === hotel.maxPrice
              const stats = priceStats[pId]
              const trend = trendData[pId]
              const vsAvg = stats ? Math.round(((price - stats.avg) / stats.avg) * 100) : 0

              return (
                <div
                  key={pId}
                  className={isBest ? 'price-best' : isWorst ? 'price-highest' : 'glass-card'}
                  style={{
                    padding: 20, borderRadius: 16, cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: isBest ? 'scale(1.03)' : 'scale(1)',
                    animation: `priceReveal 0.4s ease-out ${Object.keys(PLATFORMS).indexOf(pId) * 0.1}s both`,
                    position: 'relative', overflow: 'hidden',
                  }}
                  onMouseEnter={e => { if (!isBest) e.currentTarget.style.transform = 'scale(1.02)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = isBest ? 'scale(1.03)' : 'scale(1)' }}
                >
                  {isBest && (
                    <div style={{
                      position: 'absolute', top: 0, right: 0,
                      background: 'linear-gradient(135deg,#00ff88,#00cc66)',
                      color: '#000', fontSize: 10, fontWeight: 800,
                      padding: '4px 12px', borderRadius: '0 0 0 10px',
                    }}>最低价</div>
                  )}

                  {/* Platform name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                    <span style={{ fontSize: 20 }}>{pInfo.icon}</span>
                    <span style={{ fontWeight: 700, color: PLATFORM_COLORS[pId], fontSize: 16 }}>
                      {pInfo.name}
                    </span>
                  </div>

                  {/* Price */}
                  <div style={{
                    fontSize: 32, fontWeight: 900,
                    color: isBest ? '#00ff88' : isWorst ? '#ff6666' : '#e2e8f0',
                    lineHeight: 1, marginBottom: 8,
                  }}>
                    ¥<AnimatedPrice value={price} />
                  </div>
                  <div style={{ fontSize: 12, color: '#475569', marginBottom: 12 }}>每晚</div>

                  {/* vs avg */}
                  <div style={{
                    fontSize: 11,
                    color: vsAvg > 0 ? '#ff6666' : vsAvg < 0 ? '#00ff88' : '#64748b',
                    marginBottom: 8,
                  }}>
                    {vsAvg > 0 ? `↑ 高于近期均价 ${vsAvg}%` : vsAvg < 0 ? `↓ 低于近期均价 ${Math.abs(vsAvg)}%` : '= 与近期均价持平'}
                  </div>

                  {/* Price bar */}
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                    <div
                      className="price-bar-fill"
                      style={{
                        width: `${Math.round((price / hotel.maxPrice) * 100)}%`,
                        background: isBest ? 'linear-gradient(90deg,#00ff88,#00cc66)'
                          : isWorst ? 'linear-gradient(90deg,#ff4444,#ff8040)'
                          : 'linear-gradient(90deg,#00d4ff,#7b2ff7)',
                      }}
                    />
                  </div>

                  {/* Trend */}
                  {trend && (
                    <div style={{ marginTop: 10, fontSize: 11, color: '#475569', display: 'flex', gap: 4, alignItems: 'center' }}>
                      {trend.trend === 'up' && <span style={{ color: '#ff6666' }}>↑ 近7日涨价 {trend.percent}%</span>}
                      {trend.trend === 'down' && <span style={{ color: '#00ff88' }}>↓ 近7日降价 {trend.percent}%</span>}
                      {trend.trend === 'stable' && <span>近7日价格稳定</span>}
                    </div>
                  )}

                  {/* CTA button */}
                  <button
                    className="btn-primary"
                    style={{
                      width: '100%', marginTop: 14, padding: '9px',
                      fontSize: 13, fontWeight: 600,
                    }}
                    onClick={e => e.stopPropagation()}
                  >
                    前往 {pInfo.name} 预订
                  </button>
                </div>
              )
            })}
          </div>

          {/* Savings summary bar */}
          <div className="glass-card" style={{
            padding: '16px 24px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'linear-gradient(135deg, rgba(0,255,136,0.06), rgba(0,212,255,0.06))',
            borderColor: 'rgba(0,255,136,0.2)',
          }}>
            <div style={{ display: 'flex', align: 'center', gap: 24 }}>
              {[
                { label: '最低价', value: `¥${hotel.minPrice}`, color: '#00ff88' },
                { label: '最高价', value: `¥${hotel.maxPrice}`, color: '#ff6666' },
                { label: '平均价', value: `¥${Math.round((hotel.minPrice + hotel.maxPrice) / 2)}`, color: '#94a3b8' },
                { label: '价差', value: `¥${hotel.savings} (${hotel.savingsPercent}%)`, color: '#ffd700' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center', paddingRight: 24, borderRight: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ fontSize: 12, color: '#475569', marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 13, color: '#64748b', maxWidth: 260, textAlign: 'right' }}>
              💡 选择最低价平台预订，{hotel.savings > 200 ? `每晚可省超过 ¥${hotel.savings}，3晚可省 ¥${hotel.savings * 3}` : `每晚可省 ¥${hotel.savings}`}
            </div>
          </div>
        </section>

        {/* ======================== SECTION 2: Vertical (History) ======================== */}
        <section>
          <h2 style={{
            fontSize: 20, fontWeight: 800, color: '#e2e8f0', marginBottom: 8,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{
              background: 'linear-gradient(135deg,#ff8040,#ff6b35)',
              borderRadius: 8, padding: '4px 10px', fontSize: 12,
            }}>纵向比价</span>
            历史价格趋势
          </h2>
          <p style={{ color: '#475569', fontSize: 13, marginBottom: 20 }}>
            分析过去90天价格走势，找到最佳预订时机
          </p>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
            {/* Range selector */}
            <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4 }}>
              {RANGE_OPTIONS.map(opt => (
                <button
                  key={opt.days}
                  onClick={() => setRange(opt.days)}
                  style={{
                    padding: '5px 16px', borderRadius: 7, border: 'none', cursor: 'pointer',
                    fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
                    background: range === opt.days ? 'linear-gradient(135deg,#00d4ff,#7b2ff7)' : 'transparent',
                    color: range === opt.days ? 'white' : '#64748b',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Platform toggles */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {Object.entries(PLATFORMS).map(([pId, pInfo]) => {
                const active = activePlatforms.includes(pId)
                return (
                  <button
                    key={pId}
                    onClick={() => togglePlatform(pId)}
                    onMouseEnter={() => setHighlightedPlatform(pId)}
                    onMouseLeave={() => setHighlightedPlatform(null)}
                    style={{
                      padding: '5px 14px', borderRadius: 20, cursor: 'pointer',
                      border: `1px solid ${active ? PLATFORM_COLORS[pId] : 'rgba(255,255,255,0.1)'}`,
                      background: active ? `${PLATFORM_COLORS[pId]}18` : 'transparent',
                      color: active ? PLATFORM_COLORS[pId] : '#475569',
                      fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
                      display: 'flex', alignItems: 'center', gap: 5,
                    }}
                  >
                    <span style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: active ? PLATFORM_COLORS[pId] : '#475569',
                    }} />
                    {pInfo.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Chart */}
          <div className="glass-card" style={{ padding: '24px 16px 16px', marginBottom: 24 }}>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={340}>
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                  <defs>
                    {Object.entries(PLATFORM_COLORS).map(([pId, color]) => (
                      <linearGradient key={pId} id={`grad_${pId}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#475569', fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
                    interval={Math.floor(chartData.length / 6)}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={v => `¥${v}`}
                    width={65}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine
                    x={today}
                    stroke="rgba(0,212,255,0.4)"
                    strokeDasharray="4 2"
                    label={{ value: '今天', fill: '#00d4ff', fontSize: 10, position: 'top' }}
                  />
                  {Object.entries(PLATFORM_COLORS).map(([pId, color]) => {
                    if (!activePlatforms.includes(pId)) return null
                    const isHighlighted = highlightedPlatform === null || highlightedPlatform === pId
                    return (
                      <Area
                        key={pId}
                        type="monotone"
                        dataKey={pId}
                        stroke={color}
                        strokeWidth={isHighlighted ? 2.5 : 1}
                        fill={`url(#grad_${pId})`}
                        dot={false}
                        activeDot={{ r: 5, fill: color, strokeWidth: 0 }}
                        opacity={isHighlighted ? 1 : 0.3}
                        connectNulls
                      />
                    )
                  })}
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="spinner" />
              </div>
            )}
          </div>

          {/* Per-platform stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {Object.entries(PLATFORMS).map(([pId, pInfo]) => {
              const stats = priceStats[pId]
              const trend = trendData[pId]
              const todayPrice = hotel.prices[pId]
              if (!stats) return null

              const vsHistMin = Math.round(((todayPrice - stats.min) / stats.min) * 100)

              return (
                <div
                  key={pId}
                  className="glass-card"
                  style={{
                    padding: '16px',
                    borderColor: activePlatforms.includes(pId) ? `${PLATFORM_COLORS[pId]}30` : undefined,
                    opacity: activePlatforms.includes(pId) ? 1 : 0.5,
                    transition: 'all 0.3s',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                    <span style={{ fontSize: 16 }}>{pInfo.icon}</span>
                    <span style={{ color: PLATFORM_COLORS[pId], fontWeight: 700, fontSize: 14 }}>
                      {pInfo.name}
                    </span>
                    {trend && (
                      <span style={{
                        marginLeft: 'auto', fontSize: 10, fontWeight: 600,
                        color: trend.trend === 'up' ? '#ff6666' : trend.trend === 'down' ? '#00ff88' : '#64748b',
                      }}>
                        {trend.trend === 'up' ? `↑${trend.percent}%` : trend.trend === 'down' ? `↓${trend.percent}%` : '→'}
                      </span>
                    )}
                  </div>

                  {[
                    { label: `近${range}天最低`, value: stats.min, color: '#00ff88' },
                    { label: `近${range}天最高`, value: stats.max, color: '#ff6666' },
                    { label: `近${range}天均价`, value: stats.avg, color: '#94a3b8' },
                    { label: '今日价格', value: todayPrice, color: '#e2e8f0' },
                  ].map(row => (
                    <div key={row.label} style={{
                      display: 'flex', justifyContent: 'space-between',
                      marginBottom: 7, alignItems: 'center',
                    }}>
                      <span style={{ fontSize: 11, color: '#475569' }}>{row.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: row.color }}>
                        ¥{row.value}
                      </span>
                    </div>
                  ))}

                  {/* Today vs historical min */}
                  <div style={{
                    marginTop: 10, paddingTop: 10,
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    fontSize: 11,
                    color: vsHistMin <= 5 ? '#00ff88' : vsHistMin > 20 ? '#ff6666' : '#ffd700',
                    textAlign: 'center',
                  }}>
                    {vsHistMin <= 5
                      ? '🔥 接近历史最低价，现在是好时机！'
                      : vsHistMin > 20
                      ? `⚠️ 高于历史最低 ${vsHistMin}%，建议等待`
                      : `📊 高于历史最低 ${vsHistMin}%`}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Booking advice */}
          <div className="glass-card" style={{
            padding: '20px 24px', marginTop: 20,
            background: 'linear-gradient(135deg, rgba(123,47,247,0.08), rgba(0,212,255,0.06))',
            borderColor: 'rgba(123,47,247,0.2)',
            animation: 'slideUp 0.5s ease-out 0.3s both',
          }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
              🤖 AI 预订建议
            </h3>
            <div style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.8 }}>
              {(() => {
                const bestStats = priceStats[hotel.bestPlatform]
                if (!bestStats) return '正在分析价格数据...'
                const vsMin = Math.round(((hotel.minPrice - bestStats.min) / bestStats.min) * 100)
                const trend = trendData[hotel.bestPlatform]
                if (vsMin <= 5) {
                  return `✅ 当前价格接近历史低点（历史最低 ¥${bestStats.min}），建议立即在 ${PLATFORMS[hotel.bestPlatform]?.name} 预订锁定价格。`
                } else if (trend?.trend === 'down') {
                  return `📉 价格正处于下降通道（近7日降幅 ${trend.percent}%），可以再等待几天，预计还有进一步降价空间。`
                } else if (trend?.trend === 'up') {
                  return `📈 价格正在上涨（近7日涨幅 ${trend.percent}%），如果计划近期入住，建议尽快预订，避免继续涨价。`
                } else {
                  return `📊 价格相对稳定。在 ${PLATFORMS[hotel.bestPlatform]?.name} 上预订可享受最低价 ¥${hotel.minPrice}，高于近${range}天均价 ¥${bestStats.avg}，`
                    + (hotel.minPrice < bestStats.avg ? '当前价格低于近期均价，是不错的预订时机。' : '属于正常价格区间。')
                }
              })()}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
