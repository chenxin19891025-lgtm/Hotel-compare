// Netlify Function: price-history
// 历史价格接口
// 生产环境: 从数据库查询存储的爬取记录，或调用平台历史价格API

export const handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' }
  }

  try {
    const { hotelId, basePrice = '800', days = '90' } = event.queryStringParameters || {}
    const bp = parseInt(basePrice)
    const numDays = parseInt(days)

    const platforms = ['ctrip', 'meituan', 'fliggy', 'qunar']
    const result = {}

    platforms.forEach(platformId => {
      const platformVariance = { ctrip: 1.0, meituan: 0.97, fliggy: 1.03, qunar: 0.99 }[platformId] || 1
      result[platformId] = generateHistory(bp * platformVariance, numDays)
    })

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        hotelId,
        history: result,
        generatedAt: new Date().toISOString(),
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

function generateHistory(basePrice, days) {
  const history = []
  const today = new Date()
  let price = basePrice * (0.9 + Math.random() * 0.2)

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    const dow = date.getDay()

    const weekendMultiplier = (dow === 5 || dow === 6) ? 1.18 : (dow === 0 ? 1.1 : 1.0)
    const drift = (Math.random() - 0.5) * 0.06
    price = price * (1 + drift) * weekendMultiplier

    const minP = basePrice * 0.65
    const maxP = basePrice * 1.55
    price = Math.max(minP, Math.min(maxP, price))

    const available = Math.random() > 0.04

    history.push({
      date: dateStr,
      price: available ? Math.round(price) : null,
      available,
      isWeekend: dow === 5 || dow === 6 || dow === 0,
    })
  }
  return history
}
