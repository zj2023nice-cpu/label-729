import { describe, it, expect } from 'vitest'
import { useUserStore } from '../store/user'
import { createPinia, setActivePinia } from 'pinia'

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes as not logged in', () => {
    const user = useUserStore()
    expect(user.isLoggedIn).toBe(false)
    expect(user.user).toBeNull()
  })

  it('logs in successfully with valid credentials', () => {
    const user = useUserStore()
    const result = user.login('testuser', 'password123')
    expect(result).toBe(true)
    expect(user.isLoggedIn).toBe(true)
    expect(user.user.username).toBe('testuser')
  })

  it('fails to login with empty credentials', () => {
    const user = useUserStore()
    const result = user.login('', '')
    expect(result).toBe(false)
    expect(user.isLoggedIn).toBe(false)
  })

  it('logs out successfully', () => {
    const user = useUserStore()
    user.login('testuser', 'password123')
    user.logout()
    expect(user.isLoggedIn).toBe(false)
    expect(user.user).toBeNull()
  })

  it('registers successfully', () => {
    const user = useUserStore()
    const result = user.register('newuser', 'password123')
    expect(result).toBe(true)
  })
})
