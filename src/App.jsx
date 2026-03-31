import { useState, useEffect } from 'react'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SearchResults from './components/SearchResults'
import PriceHistorySection from './components/PriceHistorySection'
import Footer from './components/Footer'

// "Features" section shown on the home page below the hero
function FeaturesSection() {
  const features = [
    {
      icon: '⚡',
      title: '实时横向比价',
      desc: '同步抓取携程、美团、飞猪、去哪儿等平台价格，毫秒级更新，一眼找到最低价。',
      accent: '#00d4ff',
    },
    {
      icon: '📈',
      title: '历史价格趋势',
      desc: '可视化90天价格走势，自动识别价格规律，精准判断现在是否是预订最佳时机。',
      accent: '#7b2ff7',
    },
    {
      icon: '🤖',
      title: 'AI 预订建议',
      desc: '综合历史数据与当前趋势，由 AI 给出个性化预订建议，帮你省心省钱。',
      accent: '#ff8040',
    },
    {
      icon: '🔔',
      title: '价格提醒',
      desc: '设置目标价格，一旦某平台降到心理价位，立即推送通知，让你不错过任何特价。',
      accent: '#00ff88',
    },
  ]

  return (
    <section style={{
      position: 'relative', zIndex: 1,
      padding: '80px 24px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.05) 0%, transparent 60%)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <h2 style={{
            fontSize: 36, fontWeight: 900, letterSpacing: '-1px',
            background: 'linear-gradient(135deg,#e2e8f0,#94a3b8)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: 12,
          }}>
            为什么选择慧订酒店
          </h2>
          <p style={{ color: '#475569', fontSize: 15 }}>
            强大的比价引擎 + 智能分析，让每次出行住得更省
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <div
              key={i}
              className="glass-card"
              style={{
                padding: 28, textAlign: 'center',
                animation: `slideUp 0.5s ease-out ${i * 0.1}s both`,
                borderColor: `${f.accent}20`,
              }}
            >
              <div style={{
                width: 64, height: 64, borderRadius: 18, margin: '0 auto 18px',
                background: `${f.accent}15`,
                border: `1px solid ${f.accent}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
                boxShadow: `0 0 20px ${f.accent}20`,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: '#e2e8f0', marginBottom: 10 }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.8 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// "How it works" section
function HowItWorksSection() {
  const steps = [
    { num: '01', title: '输入目的地', desc: '选择城市与入住日期', icon: '📍' },
    { num: '02', title: '一键比价', desc: '系统同步查询全平台', icon: '🔄' },
    { num: '03', title: '查看趋势', desc: '分析历史价格走势', icon: '📊' },
    { num: '04', title: '最优预订', desc: '选择最低价平台下单', icon: '✅' },
  ]

  return (
    <section style={{ position: 'relative', zIndex: 1, padding: '60px 24px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center', fontSize: 32, fontWeight: 900,
          background: 'linear-gradient(135deg,#e2e8f0,#94a3b8)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 48, letterSpacing: '-0.5px',
        }}>
          4 步轻松搞定最低价
        </h2>
        <div style={{ display: 'flex', gap: 0, position: 'relative' }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute', top: 36, left: '12.5%', right: '12.5%',
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), rgba(123,47,247,0.3), transparent)',
          }} />
          {steps.map((step, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', padding: '0 12px' }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'linear-gradient(135deg,rgba(0,212,255,0.1),rgba(123,47,247,0.1))',
                border: '1px solid rgba(0,212,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px', fontSize: 28,
                position: 'relative', zIndex: 1,
                boxShadow: '0 0 20px rgba(0,212,255,0.1)',
              }}>
                {step.icon}
                <span style={{
                  position: 'absolute', top: -6, right: -6,
                  background: 'linear-gradient(135deg,#00d4ff,#7b2ff7)',
                  color: 'white', fontSize: 10, fontWeight: 800,
                  width: 22, height: 22, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {step.num.slice(1)}
                </span>
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>
                {step.title}
              </h3>
              <p style={{ fontSize: 12, color: '#475569' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials
function TestimonialsSection() {
  const reviews = [
    { name: '张先生', city: '北京', avatar: '👨‍💼', text: '用慧订比价后，同一家酒店在飞猪比携程便宜了320元，每次出差都必用！', savings: 320 },
    { name: '李女士', city: '上海', avatar: '👩‍💻', text: '历史价格功能太棒了，提前2周预订比临近日期便宜了近40%！', savings: 680 },
    { name: '王同学', city: '成都', avatar: '🧑‍🎓', text: '旅游前用这个对比了三亚各平台，最终省了500多块，强烈推荐！', savings: 523 },
  ]

  return (
    <section style={{ position: 'relative', zIndex: 1, padding: '60px 24px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center', fontSize: 28, fontWeight: 900, color: '#e2e8f0',
          marginBottom: 36,
        }}>
          用户怎么说
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {reviews.map((r, i) => (
            <div key={i} className="glass-card" style={{ padding: 24, animation: `slideUp 0.5s ease-out ${i * 0.1}s both` }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontSize: 36 }}>{r.avatar}</span>
                <div>
                  <div style={{ fontWeight: 700, color: '#e2e8f0', fontSize: 14 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: '#475569' }}>来自{r.city}</div>
                </div>
                <div style={{
                  marginLeft: 'auto', fontSize: 13, fontWeight: 800, color: '#00ff88',
                  background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)',
                  borderRadius: 8, padding: '4px 10px',
                }}>
                  省¥{r.savings}
                </div>
              </div>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.8, fontStyle: 'italic' }}>
                "{r.text}"
              </p>
              <div style={{ display: 'flex', marginTop: 12, color: '#ffd700', fontSize: 14 }}>
                {'★★★★★'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============ MAIN APP ============
export default function App() {
  const [view, setView] = useState('home')      // 'home' | 'results' | 'detail'
  const [query, setQuery] = useState(null)
  const [selectedHotel, setSelectedHotel] = useState(null)

  // Restore scroll position when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [view])

  const handleSearch = (q) => {
    setQuery(q)
    setView('results')
  }

  const handleHotelSelect = (hotel) => {
    setSelectedHotel(hotel)
    setView('detail')
  }

  const handleBackToResults = () => {
    setView('results')
    setSelectedHotel(null)
  }

  const handleBackToHome = () => {
    setView('home')
    setQuery(null)
    setSelectedHotel(null)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#050510', position: 'relative' }}>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Animated particle canvas */}
      <ParticleBackground />

      {/* Fixed navbar */}
      <Navbar onLogoClick={handleBackToHome} />

      {/* Views */}
      {view === 'home' && (
        <>
          <HeroSection onSearch={handleSearch} />
          <div className="section-divider" />
          <FeaturesSection />
          <div className="section-divider" />
          <HowItWorksSection />
          <div className="section-divider" />
          <TestimonialsSection />
          <Footer />
        </>
      )}

      {view === 'results' && (
        <>
          <SearchResults
            query={query}
            onHotelSelect={handleHotelSelect}
            onBack={handleBackToHome}
          />
          <Footer />
        </>
      )}

      {view === 'detail' && selectedHotel && (
        <>
          <PriceHistorySection
            hotel={selectedHotel}
            onBack={handleBackToResults}
          />
          <Footer />
        </>
      )}
    </div>
  )
}
