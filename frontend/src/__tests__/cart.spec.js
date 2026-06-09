import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../store/cart.js'

describe('useCartStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const sampleProduct = (overrides = {}) => ({
    id: 1,
    name: 'Demo Product',
    price: 100,
    selectedColor: 'red',
    selectedSize: 'M',
    ...overrides
  })

  it('adds a new product into the cart with quantity 1', () => {
    const cart = useCartStore()
    cart.addToCart(sampleProduct())

    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(1)
    expect(cart.items[0].selected).toBe(true)
    expect(cart.totalItems).toBe(1)
  })

  it('increments quantity when same product variant is added again', () => {
    const cart = useCartStore()
    cart.addToCart(sampleProduct())
    cart.addToCart(sampleProduct())

    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(2)
    expect(cart.totalItems).toBe(2)
  })

  it('treats different variants as different cart items', () => {
    const cart = useCartStore()
    cart.addToCart(sampleProduct({ selectedColor: 'red' }))
    cart.addToCart(sampleProduct({ selectedColor: 'blue' }))

    expect(cart.items).toHaveLength(2)
  })

  it('computes selected total price correctly', () => {
    const cart = useCartStore()
    cart.addToCart(sampleProduct({ id: 1, price: 100 }))
    cart.addToCart(sampleProduct({ id: 2, price: 50, selectedColor: 'blue' }))

    expect(cart.totalPrice).toBe(150)
    cart.toggleSelection(cart.items[0].cartItemId)
    expect(cart.totalPrice).toBe(50)
    expect(cart.finalPrice).toBe(50)
  })

  it('removes item when quantity drops to zero', () => {
    const cart = useCartStore()
    cart.addToCart(sampleProduct())
    const id = cart.items[0].cartItemId

    cart.updateQuantity(id, 0)
    expect(cart.items).toHaveLength(0)
  })

  it('clearCart empties the cart', () => {
    const cart = useCartStore()
    cart.addToCart(sampleProduct())
    cart.clearCart()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
  })
})
