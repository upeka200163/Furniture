export const PRODUCT_IMAGE_FALLBACK = '/assets/product-placeholder.svg'

export function resolveProductImage(image) {
  if (!image || typeof image !== 'string') return PRODUCT_IMAGE_FALLBACK
  const value = image.trim()
  if (value.startsWith('https://') || value.startsWith('http://') || value.startsWith('/')) return value
  return `/assets/${value}`
}

export function handleProductImageError(event) {
  const image = event.currentTarget
  if (image.src.endsWith(PRODUCT_IMAGE_FALLBACK)) return
  image.onerror = null
  image.src = PRODUCT_IMAGE_FALLBACK
}
