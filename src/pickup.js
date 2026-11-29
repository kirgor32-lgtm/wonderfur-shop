export const pickupPointsUrl = (api, key) => api && key
  ? `${api.replace(/\/$/, '')}/api/public/pickup-points?key=${encodeURIComponent(key)}`
  : ''

export const pickupPointLabel = (p) => [p?.name || '5Post', p?.address].filter(Boolean).join(', ')

export const pickupPointDelivery = (p) => pickupPointLabel(p)
