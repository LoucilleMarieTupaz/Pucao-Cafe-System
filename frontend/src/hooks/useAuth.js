import { useState } from 'react'
import { api } from '../services/api'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [showAuth, setShowAuth] = useState(false)

  const role = user?.role || 'guest'

  const openAuth = () => setShowAuth(true)
  const login = (loggedInUser) => {
    setUser(loggedInUser)
    setShowAuth(false)
  }
  const browseAsGuest = () => {
    setUser(null)
    setShowAuth(false)
  }
  const logout = () => {
    setUser(null)
    setShowAuth(true)
  }

  const saveProfile = async (profile) => {
    if (!user?.id) return
    try {
      const updated = await api.updateUser(user.id, profile)
      setUser(updated)
    } catch {
      setUser((prev) => ({ ...prev, ...profile }))
    }
  }

  return { user, role, showAuth, openAuth, login, browseAsGuest, logout, saveProfile }
}
