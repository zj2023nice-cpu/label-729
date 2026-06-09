import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../cart'

const mockProduct = {
  id: 1,
  name: '测试商品',
  price: 99.99,
  selectedColor: 'red',
  selectedSize: 'M',
}

const mockProduct2 = {
  id: 2,
  name: '另一个商品',
  price: 199.99,
}

describe('Cart Store', () => {
  let cartStore

  beforeEach(() => {
    setActivePinia(createPinia())
    cartStore = useCartStore()
  })

  describe('initial state', () => {
    it('should initialize with empty cart', () => {
      expect(cartStore.items).toEqual([])
      expect(cartStore.totalItems).toBe(0)
      expect(cartStore.selectedTotalItems).toBe(0)
      expect(cartStore.totalPrice).toBe(0)
      expect(cartStore.allSelected).toBe(false)
    })
  })

  describe('getCartItemId', () => {
    it('should generate id with color and size', () => {
      const id = cartStore.getCartItemId(mockProduct)
      expect(id).toBe('1-red-M')
    })

    it('should use default when no color/size selected', () => {
      const id = cartStore.getCartItemId(mockProduct2)
      expect(id).toBe('2-default-default')
    })
  })

  describe('addToCart', () => {
    it('should add new product to cart', () => {
      cartStore.addToCart(mockProduct)
      expect(cartStore.items.length).toBe(1)
      expect(cartStore.items[0].id).toBe(1)
      expect(cartStore.items[0].quantity).toBe(1)
      expect(cartStore.items[0].selected).toBe(true)
      expect(cartStore.items[0].cartItemId).toBe('1-red-M')
    })

    it('should increment quantity for same product', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct)
      expect(cartStore.items.length).toBe(1)
      expect(cartStore.items[0].quantity).toBe(3)
      expect(cartStore.totalItems).toBe(3)
    })

    it('should treat same product with different options as separate items', () => {
      const productBlue = { ...mockProduct, selectedColor: 'blue' }
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(productBlue)
      expect(cartStore.items.length).toBe(2)
      expect(cartStore.totalItems).toBe(2)
    })

    it('should add new products at the beginning (unshift)', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      expect(cartStore.items[0].id).toBe(2)
      expect(cartStore.items[1].id).toBe(1)
    })
  })

  describe('removeFromCart', () => {
    it('should remove item by cartItemId', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      expect(cartStore.items.length).toBe(2)

      cartStore.removeFromCart('1-red-M')
      expect(cartStore.items.length).toBe(1)
      expect(cartStore.items[0].id).toBe(2)
    })

    it('should remove item by product id (fallback)', () => {
      cartStore.addToCart(mockProduct2)
      cartStore.removeFromCart(2)
      expect(cartStore.items.length).toBe(0)
    })

    it('should do nothing when item not found', () => {
      cartStore.addToCart(mockProduct)
      cartStore.removeFromCart('non-existent-id')
      expect(cartStore.items.length).toBe(1)
    })
  })

  describe('updateQuantity', () => {
    it('should update item quantity', () => {
      cartStore.addToCart(mockProduct)
      cartStore.updateQuantity('1-red-M', 5)
      expect(cartStore.items[0].quantity).toBe(5)
      expect(cartStore.totalItems).toBe(5)
    })

    it('should remove item when quantity <= 0', () => {
      cartStore.addToCart(mockProduct)
      cartStore.updateQuantity('1-red-M', 0)
      expect(cartStore.items.length).toBe(0)
    })

    it('should remove item when quantity is negative', () => {
      cartStore.addToCart(mockProduct)
      cartStore.updateQuantity('1-red-M', -1)
      expect(cartStore.items.length).toBe(0)
    })
  })

  describe('toggleSelection', () => {
    it('should toggle item selected state', () => {
      cartStore.addToCart(mockProduct)
      expect(cartStore.items[0].selected).toBe(true)

      cartStore.toggleSelection('1-red-M')
      expect(cartStore.items[0].selected).toBe(false)

      cartStore.toggleSelection('1-red-M')
      expect(cartStore.items[0].selected).toBe(true)
    })

    it('should toggle by product id fallback', () => {
      cartStore.addToCart(mockProduct2)
      cartStore.toggleSelection(2)
      expect(cartStore.items[0].selected).toBe(false)
    })
  })

  describe('toggleAllSelection', () => {
    it('should select all items', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      cartStore.items[0].selected = false

      cartStore.toggleAllSelection(true)
      expect(cartStore.items[0].selected).toBe(true)
      expect(cartStore.items[1].selected).toBe(true)
      expect(cartStore.allSelected).toBe(true)
    })

    it('should deselect all items', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      expect(cartStore.allSelected).toBe(true)

      cartStore.toggleAllSelection(false)
      expect(cartStore.items[0].selected).toBe(false)
      expect(cartStore.items[1].selected).toBe(false)
      expect(cartStore.allSelected).toBe(false)
    })
  })

  describe('clearCart', () => {
    it('should empty all items', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      expect(cartStore.items.length).toBe(2)

      cartStore.clearCart()
      expect(cartStore.items).toEqual([])
      expect(cartStore.totalItems).toBe(0)
      expect(cartStore.totalPrice).toBe(0)
    })
  })

  describe('computed properties', () => {
    it('should calculate totalItems correctly', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      expect(cartStore.totalItems).toBe(3)
    })

    it('should calculate selectedTotalItems correctly', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      cartStore.items[1].selected = false

      expect(cartStore.selectedTotalItems).toBe(2)
    })

    it('should calculate totalPrice only for selected items', () => {
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct)
      cartStore.addToCart(mockProduct2)
      cartStore.items[2].selected = false

      const expectedTotal = 99.99 * 2
      expect(cartStore.totalPrice).toBeCloseTo(expectedTotal, 2)
    })

    it('should calculate finalPrice as totalPrice minus discount', () => {
      cartStore.addToCart(mockProduct)
      expect(cartStore.finalPrice).toBe(cartStore.totalPrice - cartStore.totalDiscount)
      expect(cartStore.finalPrice).toBe(99.99)
    })

    it('should reflect allSelected correctly', () => {
      cartStore.addToCart(mockProduct)
      expect(cartStore.allSelected).toBe(true)

      cartStore.addToCart(mockProduct2)
      expect(cartStore.allSelected).toBe(true)

      cartStore.items[0].selected = false
      expect(cartStore.allSelected).toBe(false)
    })

    it('allSelected should be false when cart is empty', () => {
      expect(cartStore.allSelected).toBe(false)
    })
  })
})
