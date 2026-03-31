export default function Footer() {
  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      borderTop: '1px solid rgba(0,212,255,0.08)',
      background: 'rgba(5,5,16,0.8)',
      backdropFilter: 'blur(20px)',
      padding: '48px 32px 32px',
      marginTop: 60,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg,#00d4ff,#7b2ff7)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>🏨</div>
              <span style={{
                fontSize: 18, fontWeight: 800,
                background: 'linear-gradient(135deg,#00d4ff,#7b2ff7)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>慧订酒店</span>
            </div>
            <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.8, marginBottom: 16 }}>
              聚合中国主流酒店预订平台，智能比价，帮助每位旅行者找到最优惠的住宿方案。
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['微博', '微信', '抖音'].map(s => (
                <button key={s} style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#64748b', borderRadius: 8, padding: '5px 12px',
                  cursor: 'pointer', fontSize: 12, transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.target.style.color = '#00d4ff'; e.target.style.borderColor = 'rgba(0,212,255,0.3)' }}
                  onMouseLeave={e => { e.target.style.color = '#64748b'; e.target.style.borderColor = 'rgba(255,255,255,0.08)' }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {[
            {
              title: '合作平台', links: [
                { name: '携程旅行', icon: '✈️' },
                { name: '美团酒店', icon: '🍔' },
                { name: '飞猪旅行', icon: '🐷' },
                { name: '去哪儿网', icon: '🔍' },
              ]
            },
            {
              title: '功能介绍', links: [
                { name: '横向比价' },
                { name: '纵向趋势' },
                { name: 'AI预订建议' },
                { name: '价格提醒' },
              ]
            },
            {
              title: '关于我们', links: [
                { name: '服务条款' },
                { name: '隐私政策' },
                { name: 'API 文档' },
                { name: '联系我们' },
              ]
            },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', marginBottom: 14, letterSpacing: 1 }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none' }}>
                {col.links.map(link => (
                  <li key={link.name} style={{ marginBottom: 10 }}>
                    <a href="#" style={{
                      color: '#475569', fontSize: 13, textDecoration: 'none',
                      display: 'flex', alignItems: 'center', gap: 6,
                      transition: 'color 0.2s',
                    }}
                      onMouseEnter={e => { e.target.style.color = '#00d4ff' }}
                      onMouseLeave={e => { e.target.style.color = '#475569' }}
                    >
                      {link.icon && <span>{link.icon}</span>}
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <span style={{ fontSize: 12, color: '#334155' }}>
            © 2026 慧订酒店 · 价格数据仅供参考，以各平台实际显示为准
          </span>
          <div style={{ display: 'flex', gap: 16 }}>
            {['携程', '美团', '飞猪', '去哪儿'].map(p => (
              <span key={p} style={{ fontSize: 11, color: '#1e293b' }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
