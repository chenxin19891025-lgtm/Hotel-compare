// ============================================================
// 模拟数据层
// 生产环境替换方案：
// - 携程开放平台: https://open.ctrip.com
// - 美团开放平台: https://open.meituan.com
// - 飞猪开放平台: https://open.fliggy.com
// - 去哪儿开放平台: https://open.qunar.com
// 或使用服务端代理抓取各平台价格（需处理反爬机制）
// ============================================================

export const PLATFORMS = {
  ctrip:   { id: 'ctrip',   name: '携程',   color: '#0046CC', textColor: '#4d94ff', icon: '✈️' },
  meituan: { id: 'meituan', name: '美团',   color: '#FFBA00', textColor: '#ffd700', icon: '🍔' },
  fliggy:  { id: 'fliggy',  name: '飞猪',   color: '#FF6400', textColor: '#ff8040', icon: '🐷' },
  qunar:   { id: 'qunar',   name: '去哪儿', color: '#00A050', textColor: '#00cc66', icon: '🔍' },
}

export const CITIES = [
  '北京', '上海', '广州', '深圳', '成都',
  '杭州', '重庆', '厦门', '三亚', '西安',
  '武汉', '南京', '苏州', '青岛', '大理',
]

const hotelTemplates = [
  {
    name: '瑰丽酒店',
    stars: 5,
    rating: 4.9,
    reviews: 3842,
    category: '豪华型',
    basePrice: 2200,
    amenities: ['免费WiFi', '无边泳池', '米其林餐厅', '水疗中心', '行政酒廊'],
    tags: ['hot'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  },
  {
    name: '万豪酒店',
    stars: 5,
    rating: 4.8,
    reviews: 2651,
    category: '豪华型',
    basePrice: 1680,
    amenities: ['免费WiFi', '室外泳池', '健身中心', '商务中心'],
    tags: ['discount'],
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
  },
  {
    name: '希尔顿逸林',
    stars: 5,
    rating: 4.7,
    reviews: 1923,
    category: '豪华型',
    basePrice: 1450,
    amenities: ['免费WiFi', '游泳池', '健身房', '中西餐厅'],
    tags: [],
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
  },
  {
    name: '亚朵酒店',
    stars: 4,
    rating: 4.6,
    reviews: 4201,
    category: '舒适型',
    basePrice: 650,
    amenities: ['免费WiFi', '图书馆', '健身中心', '全日餐厅'],
    tags: ['new'],
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
  },
  {
    name: '希岸轻奢酒店',
    stars: 4,
    rating: 4.5,
    reviews: 3102,
    category: '舒适型',
    basePrice: 520,
    amenities: ['免费WiFi', '游泳池', '商务中心', '早餐'],
    tags: ['discount'],
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
  },
  {
    name: '维也纳酒店',
    stars: 4,
    rating: 4.4,
    reviews: 5648,
    category: '舒适型',
    basePrice: 380,
    amenities: ['免费WiFi', '免费停车', '中西早餐'],
    tags: ['hot'],
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
  },
  {
    name: '汉庭酒店',
    stars: 3,
    rating: 4.3,
    reviews: 8902,
    category: '经济型',
    basePrice: 260,
    amenities: ['免费WiFi', '中央空调'],
    tags: [],
    image: 'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&q=80',
  },
  {
    name: '如家精选',
    stars: 3,
    rating: 4.2,
    reviews: 7341,
    category: '经济型',
    basePrice: 220,
    amenities: ['免费WiFi', '24小时前台'],
    tags: [],
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  },
]

// 生成平台价格波动（真实场景中从各平台API获取）
function generatePlatformPrices(basePrice) {
  const variation = () => 1 + (Math.random() * 0.2 - 0.1) // ±10%
  const prices = {
    ctrip:   Math.round(basePrice * variation()),
    meituan: Math.round(basePrice * variation()),
    fliggy:  Math.round(basePrice * variation()),
    qunar:   Math.round(basePrice * variation()),
  }
  // 模拟某平台特价
  const platforms = Object.keys(prices)
  const dealPlatform = platforms[Math.floor(Math.random() * platforms.length)]
  prices[dealPlatform] = Math.round(prices[dealPlatform] * 0.85)
  return prices
}

// 生成90天历史价格
function generatePriceHistory(basePrice, platform) {
  const history = []
  const today = new Date()
  let currentPrice = basePrice * (0.9 + Math.random() * 0.2)

  for (let i = 89; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    // 周末价格上涨
    const dayOfWeek = date.getDay()
    const weekendMultiplier = (dayOfWeek === 5 || dayOfWeek === 6) ? 1.2 : 1.0

    // 随机价格漂移
    const drift = (Math.random() - 0.5) * 0.08
    currentPrice = currentPrice * (1 + drift) * weekendMultiplier

    // 限制价格在合理范围内
    const minPrice = basePrice * 0.7
    const maxPrice = basePrice * 1.5
    currentPrice = Math.max(minPrice, Math.min(maxPrice, currentPrice))

    // 部分日期不可用
    const available = Math.random() > 0.05

    history.push({
      date: dateStr,
      price: available ? Math.round(currentPrice) : null,
      available,
    })
  }
  return history
}

// 生成酒店列表
export function generateHotels(city, checkIn, checkOut, guests = 1) {
  return hotelTemplates.map((template, index) => {
    const id = `${city}_${index + 1}`
    const currentPrices = generatePlatformPrices(template.basePrice)
    const minPrice = Math.min(...Object.values(currentPrices))
    const maxPrice = Math.max(...Object.values(currentPrices))
    const bestPlatform = Object.entries(currentPrices).find(([, v]) => v === minPrice)?.[0]

    // 根据城市微调价格
    const cityMultipliers = {
      '三亚': 1.4, '上海': 1.3, '北京': 1.25, '深圳': 1.2, '杭州': 1.1,
      '成都': 1.0, '重庆': 0.95, '广州': 1.1, '厦门': 1.05, '西安': 0.9,
    }
    const multiplier = cityMultipliers[city] || 1.0

    const adjustedPrices = {}
    Object.entries(currentPrices).forEach(([k, v]) => {
      adjustedPrices[k] = Math.round(v * multiplier)
    })

    const distance = (0.5 + Math.random() * 9.5).toFixed(1)

    return {
      id,
      name: `${city}${template.name}`,
      city,
      address: `${city}市${['东城区', '西城区', '南山区', '天府新区', '滨海新区'][index % 5]}核心商圈`,
      stars: template.stars,
      rating: template.rating,
      reviews: template.reviews,
      category: template.category,
      distance: `距市中心 ${distance} km`,
      amenities: template.amenities,
      tags: template.tags,
      image: template.image,
      prices: adjustedPrices,
      minPrice: Math.min(...Object.values(adjustedPrices)),
      maxPrice: Math.max(...Object.values(adjustedPrices)),
      bestPlatform,
      savings: Math.round(maxPrice - minPrice),
      savingsPercent: Math.round(((maxPrice - minPrice) / maxPrice) * 100),
    }
  })
}

// 生成历史价格数据（所有平台）
export function generateAllPriceHistory(hotel) {
  const result = {}
  Object.keys(PLATFORMS).forEach(platformId => {
    const basePrice = hotel.prices[platformId]
    result[platformId] = generatePriceHistory(basePrice, platformId)
  })
  return result
}

// 价格趋势分析
export function analyzePriceTrend(history) {
  const recent = history.filter(h => h.price).slice(-7)
  const older = history.filter(h => h.price).slice(-30, -7)

  if (!recent.length || !older.length) return { trend: 'stable', percent: 0 }

  const recentAvg = recent.reduce((sum, h) => sum + h.price, 0) / recent.length
  const olderAvg = older.reduce((sum, h) => sum + h.price, 0) / older.length
  const change = ((recentAvg - olderAvg) / olderAvg) * 100

  if (change > 5) return { trend: 'up', percent: Math.round(change) }
  if (change < -5) return { trend: 'down', percent: Math.round(Math.abs(change)) }
  return { trend: 'stable', percent: Math.round(Math.abs(change)) }
}

// 计算历史最低/最高价格
export function calcPriceStats(history) {
  const validPrices = history.filter(h => h.price).map(h => h.price)
  if (!validPrices.length) return { min: 0, max: 0, avg: 0 }
  return {
    min: Math.min(...validPrices),
    max: Math.max(...validPrices),
    avg: Math.round(validPrices.reduce((s, p) => s + p, 0) / validPrices.length),
  }
}
