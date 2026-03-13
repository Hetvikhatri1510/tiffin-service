const STORAGE_KEYS = {
  USERS: 'ht_users',
  CURRENT_USER: 'ht_current_user',
  CART: 'ht_cart',
  ORDERS: 'ht_orders',
  SUBSCRIPTION: 'ht_subscription',
  WALLET: 'ht_wallet',
}

function safeParse(defaultValue, raw) {
  if (!raw) return defaultValue
  try {
    return JSON.parse(raw)
  } catch {
    return defaultValue
  }
}

export function getUsers() {
  return safeParse([], localStorage.getItem(STORAGE_KEYS.USERS))
}

export function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

export function getCurrentUser() {
  return safeParse(null, localStorage.getItem(STORAGE_KEYS.CURRENT_USER))
}

export function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
    return
  }
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user))
}

export function getCart() {
  return safeParse([], localStorage.getItem(STORAGE_KEYS.CART))
}

export function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart))
}

export function getOrders() {
  return safeParse([], localStorage.getItem(STORAGE_KEYS.ORDERS))
}

export function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
}

export function getSubscription() {
  return safeParse(null, localStorage.getItem(STORAGE_KEYS.SUBSCRIPTION))
}

export function saveSubscription(subscription) {
  if (!subscription) {
    localStorage.removeItem(STORAGE_KEYS.SUBSCRIPTION)
  } else {
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, JSON.stringify(subscription))
  }
}

export function getWalletBalance() {
  const raw = localStorage.getItem(STORAGE_KEYS.WALLET)
  if (!raw) return 0
  const parsed = Number(raw)
  if (Number.isNaN(parsed)) return 0
  return parsed
}

export function saveWalletBalance(amount) {
  localStorage.setItem(STORAGE_KEYS.WALLET, String(amount))
}

export function creditWallet(amount) {
  const current = getWalletBalance()
  const updated = current + amount
  saveWalletBalance(updated)
  return updated
}

export function debitWallet(amount) {
  const current = getWalletBalance()
  const updated = Math.max(0, current - amount)
  saveWalletBalance(updated)
  return updated
}

