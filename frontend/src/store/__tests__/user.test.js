import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../user'

describe('User Store', () => {
  let userStore

  beforeEach(() => {
    setActivePinia(createPinia())
    userStore = useUserStore()
  })

  describe('initial state', () => {
    it('should initialize with no user logged in', () => {
      expect(userStore.user).toBeNull()
      expect(userStore.isLoggedIn).toBe(false)
    })
  })

  describe('login', () => {
    it('should login successfully with valid credentials', () => {
      const result = userStore.login('testuser', 'password123')
      expect(result).toBe(true)
      expect(userStore.isLoggedIn).toBe(true)
      expect(userStore.user).toEqual({ username: 'testuser' })
    })

    it('should fail login with empty username', () => {
      const result = userStore.login('', 'password123')
      expect(result).toBe(false)
      expect(userStore.isLoggedIn).toBe(false)
      expect(userStore.user).toBeNull()
    })

    it('should fail login with empty password', () => {
      const result = userStore.login('testuser', '')
      expect(result).toBe(false)
      expect(userStore.isLoggedIn).toBe(false)
      expect(userStore.user).toBeNull()
    })

    it('should fail login with both empty', () => {
      const result = userStore.login('', '')
      expect(result).toBe(false)
      expect(userStore.isLoggedIn).toBe(false)
    })

    it('should overwrite user data on subsequent login', () => {
      userStore.login('user1', 'pass1')
      expect(userStore.user.username).toBe('user1')

      userStore.login('user2', 'pass2')
      expect(userStore.isLoggedIn).toBe(true)
      expect(userStore.user.username).toBe('user2')
    })
  })

  describe('logout', () => {
    it('should clear user state on logout', () => {
      userStore.login('testuser', 'password123')
      expect(userStore.isLoggedIn).toBe(true)

      userStore.logout()
      expect(userStore.isLoggedIn).toBe(false)
      expect(userStore.user).toBeNull()
    })

    it('should handle logout when not logged in', () => {
      expect(() => userStore.logout()).not.toThrow()
      expect(userStore.isLoggedIn).toBe(false)
      expect(userStore.user).toBeNull()
    })
  })

  describe('register', () => {
    it('should return true for registration', () => {
      const result = userStore.register('newuser', 'newpassword')
      expect(result).toBe(true)
    })

    it('should not auto-login after register', () => {
      userStore.register('newuser', 'newpassword')
      expect(userStore.isLoggedIn).toBe(false)
      expect(userStore.user).toBeNull()
    })
  })
})
