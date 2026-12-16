// Единое правило для корзины: несовместимый промокод отключает списание бонусов.
export function bonusLimitForPromo({ bonus, total, discount, minPay, promo }) {
  if (promo && promo.bonusCompatible === false) return 0
  return Math.max(0, Math.min(bonus, total - discount - minPay))
}
