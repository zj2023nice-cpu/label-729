import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../cart.js'

describe('Cart Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with empty cart', () => {
    const cart = useCartStore()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
    expect(cart.totalPrice).toBe(0)
  })

  it('adds a product to cart', () => {
    const cart = useCartStore()
    const product = {
      id: 1,
      name: 'Test Product',
      price: 99.99
    }

    cart.addToCart(product)
    
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].name).toBe('Test Product')
    expect(cart.items[0].quantity).toBe(1)
    expect(cart.totalItems).toBe(1)
  })

  it('increments quantity when adding same product twice', () => {
    const cart = useCartStore()
    const product = {
      id: 1,
      name: 'Test Product',
      price: 99.99
    }

    cart.addToCart(product)
    cart.addToCart(product)
    
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(2)
    expect(cart.totalItems).toBe(2)
  })

  it('removes item from cart', () => {
    const cart = useCartStore()
    const product = {
      id: 1,
      name: 'Test Product',
      price: 99.99
    }

    cart.addToCart(product)
    expect(cart.items).toHaveLength(1)
    
    cart.removeFromCart('1-default-default')
    expect(cart.items).toHaveLength(0)
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.addToCart({ id: 1, name: 'Product 1', price: 10 })
    cart.addToCart({ id: 2, name: 'Product 2', price: 20 })
    
    expect(cart.items).toHaveLength(2)
    
    cart.clearCart()
    expect(cart.items).toHaveLength(0)
    expect(cart.totalItems).toBe(0)
  })

  it('calculates total price correctly', () => {
    const cart = useCartStore()
    
    cart.addToCart({ id: 1, name: 'Product 1', price: 10 })
    cart.addToCart({ id: 2, name: 'Product 2', price: 20 })
    
    expect(cart.totalPrice).toBe(30)
  })

  it('toggles item selection', () => {
    const cart = useCartStore()
    const product = {
      id: 1,
      name: 'Test Product',
      price: 99.99
    }

    cart.addToCart(product)
    expect(cart.items[0].selected).toBe(true)
    
    cart.toggleSelection('1-default-default')
    expect(cart.items[0].selected).toBe(false)
    
    cart.toggleSelection('1-default-default')
    expect(cart.items[0].selected).toBe(true)
  })
})
