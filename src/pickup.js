export const pickupPointsUrl = (api, key) => api && key
  ? `${api.replace(/\/$/, '')}/api/public/pickup-points?key=${encodeURIComponent(key)}`
  : ''

export const pickupPointLabel = (p) => [p?.name || '5Post', p?.address].filter(Boolean).join(', ')

export const pickupPointDelivery = (p) => pickupPointLabel(p)

export const pointsInBounds = (points, bounds, padding = 0.08) => {
  if (!bounds) return points || []
  const latPad = (bounds.north - bounds.south) * padding
  const lonPad = (bounds.east - bounds.west) * padding
  return (points || []).filter((p) => p.lat >= bounds.south - latPad && p.lat <= bounds.north + latPad && p.lon >= bounds.west - lonPad && p.lon <= bounds.east + lonPad)
}
