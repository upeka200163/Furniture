import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ml-user')) } catch { return null }
  })
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('ml-token')))
  useEffect(() => {
    const token = localStorage.getItem('ml-token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    api.get('/auth/me')
      .then(({ data }) => {
        if (localStorage.getItem('ml-token') !== token) return
        localStorage.setItem('ml-user', JSON.stringify(data.user))
        setUser(data.user)
      })
      .catch((error) => {
        if (localStorage.getItem('ml-token') !== token) return
        if (error.response?.status === 401) {
          signOut()
        } else {
          console.error('Could not verify the current session:', error)
        }
      })
      .finally(() => setLoading(false))
  }, [])
  async function signIn(email, password) {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('ml-token', data.token); localStorage.setItem('ml-user', JSON.stringify(data.user)); setUser(data.user)
    setLoading(false)
    return data.user
  }
  async function signUp(payload) {
    const { data } = await api.post('/auth/register', payload)
    localStorage.setItem('ml-token', data.token); localStorage.setItem('ml-user', JSON.stringify(data.user)); setUser(data.user)
    setLoading(false)
    return data.user
  }
  function signOut() { localStorage.removeItem('ml-token'); localStorage.removeItem('ml-user'); setUser(null); setLoading(false) }
  return <AuthContext.Provider value={{ user, loading, setLoading, signIn, signUp, signOut }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
