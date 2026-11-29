export const pickupPointsUrl = (api, key) => api && key
  ? `${api.replace(/\/$/, '')}/api/public/pickup-points?key=${encodeURIComponent(key)}`
  : ''

export const pickupPointLabel = (p) => [p?.name || '5Post', p?.address].filter(Boolean).join(', ')

export const pickupPointDelivery = (p) => pickupPointLabel(p)

export const pointsForMap = (points, center, limit = 120, selectedId = '') => {
  const [lat, lon] = center || [0, 0]
  const sorted = [...(points || [])].sort((a, b) => {
    if (a.id === selectedId) return -1
    if (b.id === selectedId) return 1
    return ((a.lat - lat) ** 2 + (a.lon - lon) ** 2) - ((b.lat - lat) ** 2 + (b.lon - lon) ** 2)
  })
  return sorted.slice(0, limit)
}
