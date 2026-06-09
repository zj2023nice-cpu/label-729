import { describe, it, expect } from 'vitest'
import { products } from '../data/products'

describe('Products Data', () => {
  it('has products array', () => {
    expect(Array.isArray(products)).toBe(true)
    expect(products.length).toBeGreaterThan(0)
  })

  it('each product has required fields', () => {
    for (const product of products) {
      expect(product).toHaveProperty('id')
      expect(product).toHaveProperty('name')
      expect(product).toHaveProperty('price')
      expect(product).toHaveProperty('category')
      expect(product).toHaveProperty('image')
      expect(typeof product.id).toBe('number')
      expect(typeof product.name).toBe('string')
      expect(typeof product.price).toBe('number')
      expect(product.price).toBeGreaterThan(0)
    }
  })

  it('has unique product IDs', () => {
    const ids = products.map((p) => p.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('has valid categories', () => {
    const validCategories = ['phone', 'computer', 'wearables', 'audio', 'home', 'clothing', 'shoes', 'accessories']
    for (const product of products) {
      expect(validCategories).toContain(product.category)
    }
  })
})
