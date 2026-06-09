import { describe, it, expect } from 'vitest'
import { useCartStore } from '../store/cart'
import { createPinia, setActivePinia } from 'pinia'

describe('Cart Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with empty items', () => {
    const cart = useCartStore()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
    expect(cart.totalPrice).toBe(0)
  })

  it('adds a product to cart', () => {
    const cart = useCartStore()
    const product = { id: 1, name: 'Test Product', price: 100 }
    cart.addToCart(product)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(1)
    expect(cart.items[0].selected).toBe(true)
    expect(cart.totalItems).toBe(1)
  })

  it('increments quantity when adding same product', () => {
    const cart = useCartStore()
    const product = { id: 1, name: 'Test Product', price: 100 }
    cart.addToCart(product)
    cart.addToCart(product)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(2)
    expect(cart.totalItems).toBe(2)
  })

  it('removes a product from cart', () => {
    const cart = useCartStore()
    const product = { id: 1, name: 'Test Product', price: 100 }
    cart.addToCart(product)
    cart.removeFromCart(1)
    expect(cart.items).toHaveLength(0)
  })

  it('calculates total price for selected items', () => {
    const cart = useCartStore()
    cart.addToCart({ id: 1, name: 'Product A', price: 100 })
    cart.addToCart({ id: 2, name: 'Product B', price: 200 })
    expect(cart.totalPrice).toBe(300)
  })

  it('excludes unselected items from total price', () => {
    const cart = useCartStore()
    cart.addToCart({ id: 1, name: 'Product A', price: 100 })
    cart.addToCart({ id: 2, name: 'Product B', price: 200 })
    cart.toggleSelection(1)
    expect(cart.totalPrice).toBe(200)
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.addToCart({ id: 1, name: 'Product A', price: 100 })
    cart.clearCart()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
  })

  it('toggles all selection', () => {
    const cart = useCartStore()
    cart.addToCart({ id: 1, name: 'Product A', price: 100 })
    cart.addToCart({ id: 2, name: 'Product B', price: 200 })
    cart.toggleAllSelection(false)
    expect(cart.allSelected).toBe(false)
    expect(cart.totalPrice).toBe(0)
    cart.toggleAllSelection(true)
    expect(cart.allSelected).toBe(true)
  })

  it('updates quantity and removes item when quantity reaches 0', () => {
    const cart = useCartStore()
    cart.addToCart({ id: 1, name: 'Product A', price: 100 })
    cart.updateQuantity(1, 5)
    expect(cart.items[0].quantity).toBe(5)
    cart.updateQuantity(1, 0)
    expect(cart.items).toHaveLength(0)
  })
})
