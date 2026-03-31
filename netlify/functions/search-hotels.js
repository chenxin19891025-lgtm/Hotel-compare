// Netlify Function: search-hotels
// 生产环境集成指南:
// 1. 携程API: 申请 open.ctrip.com 开放平台权限，使用 HotelSearch 接口
// 2. 美团API: open.meituan.com 申请商户权限
// 3. 飞猪API: 阿里巴巴开放平台 open.fliggy.com
// 4. 去哪儿API: open.qunar.com 开发者中心
// 5. 或使用 Puppeteer/Playwright 做服务端渲染抓取（需配合代理池）

export const handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' }
  }

  try {
    const params = event.queryStringParameters || {}
    const { city = '北京', checkIn, checkOut, guests = 1 } = params

    // =============================================
    // 在此接入真实API（示例）:
    // const ctripData = await fetchCtripHotels({ city, checkIn, checkOut, guests })
    // const meituanData = await fetchMeituanHotels({ city, checkIn, checkOut, guests })
    // const fliggyData = await fetchFliggyHotels({ city, checkIn, checkOut, guests })
    // const qunarData = await fetchQunarHotels({ city, checkIn, checkOut, guests })
    // const hotels = mergeAndCompare(ctripData, meituanData, fliggyData, qunarData)
    // =============================================

    // 当前使用模拟数据
    const { generateHotels } = await import('./mockDataNode.js').catch(() => {
      // fallback: 内联生成数据
      return { generateHotels: inlineGenerate }
    })

    const hotels = await generateHotelsInline(city, checkIn, checkOut, parseInt(guests))

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        city,
        checkIn,
        checkOut,
        guests,
        hotels,
        timestamp: new Date().toISOString(),
        dataSource: 'mock', // 改为 'live' 接入真实API后
      }),
    }
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: error.message }),
    }
  }
}

// ---- 内联模拟数据生成（无需额外导入）----
async function generateHotelsInline(city, checkIn, checkOut, guests) {
  const templates = [
    { name: '瑰丽酒店', stars: 5, rating: 4.9, reviews: 3842, basePrice: 2200, category: '豪华型', amenities: ['无边泳池', '米其林餐厅', '水疗中心'], tags: ['hot'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80' },
    { name: '万豪酒店', stars: 5, rating: 4.8, reviews: 2651, basePrice: 1680, category: '豪华型', amenities: ['室外泳池', '健身中心', '商务中心'], tags: ['discount'], image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80' },
    { name: '希尔顿逸林', stars: 5, rating: 4.7, reviews: 1923, basePrice: 1450, category: '豪华型', amenities: ['游泳池', '健身房', '中西餐厅'], tags: [], image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80' },
    { name: '亚朵酒店', stars: 4, rating: 4.6, reviews: 4201, basePrice: 650, category: '舒适型', amenities: ['图书馆', '健身中心'], tags: ['new'], image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80' },
    { name: '希岸轻奢', stars: 4, rating: 4.5, reviews: 3102, basePrice: 520, category: '舒适型', amenities: ['游泳池', '早餐'], tags: ['discount'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80' },
    { name: '维也纳酒店', stars: 4, rating: 4.4, reviews: 5648, basePrice: 380, category: '舒适型', amenities: ['免费停车', '中西早餐'], tags: ['hot'], image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80' },
    { name: '汉庭酒店', stars: 3, rating: 4.3, reviews: 8902, basePrice: 260, category: '经济型', amenities: ['免费WiFi'], tags: [], image: 'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&q=80' },
    { name: '如家精选', stars: 3, rating: 4.2, reviews: 7341, basePrice: 220, category: '经济型', amenities: ['24小时前台'], tags: [], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80' },
  ]

  const cityMultipliers = { '三亚': 1.4, '上海': 1.3, '北京': 1.25, '深圳': 1.2, '杭州': 1.1, '成都': 1.0 }
  const multiplier = cityMultipliers[city] || 1.0

  return templates.map((t, i) => {
    const bp = t.basePrice * multiplier
    const variation = () => 1 + (Math.random() * 0.2 - 0.1)
    const prices = {
      ctrip: Math.round(bp * variation()),
      meituan: Math.round(bp * variation()),
      fliggy: Math.round(bp * variation()),
      qunar: Math.round(bp * variation()),
    }
    const platforms = Object.keys(prices)
    const dealPlatform = platforms[Math.floor(Math.random() * platforms.length)]
    prices[dealPlatform] = Math.round(prices[dealPlatform] * 0.85)

    const minPrice = Math.min(...Object.values(prices))
    const maxPrice = Math.max(...Object.values(prices))
    const bestPlatform = Object.entries(prices).find(([, v]) => v === minPrice)?.[0]
    const areas = ['东城区', '西城区', '南山区', '天府新区', '滨海新区']
    const distance = (0.5 + Math.random() * 9.5).toFixed(1)

    return {
      id: `${city}_${i + 1}`,
      name: `${city}${t.name}`,
      city, stars: t.stars, rating: t.rating, reviews: t.reviews,
      category: t.category, amenities: t.amenities, tags: t.tags, image: t.image,
      address: `${city}市${areas[i % 5]}核心商圈`,
      distance: `距市中心 ${distance} km`,
      prices, minPrice, maxPrice, bestPlatform,
      savings: Math.round(maxPrice - minPrice),
      savingsPercent: Math.round(((maxPrice - minPrice) / maxPrice) * 100),
    }
  })
}
