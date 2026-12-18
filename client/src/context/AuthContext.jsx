import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ml-user')) } catch { return null }
  })
  const [loading, setLoading] = useState(false)
  useEffect(() => { if (!localStorage.getItem('ml-token')) setUser(null) }, [])
  async function signIn(email, password) {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('ml-token', data.token); localStorage.setItem('ml-user', JSON.stringify(data.user)); setUser(data.user)
    return data.user
  }
  async function signUp(payload) {
    const { data } = await api.post('/auth/register', payload)
    localStorage.setItem('ml-token', data.token); localStorage.setItem('ml-user', JSON.stringify(data.user)); setUser(data.user)
    return data.user
  }
  function signOut() { localStorage.removeItem('ml-token'); localStorage.removeItem('ml-user'); setUser(null) }
  return <AuthContext.Provider value={{ user, loading, setLoading, signIn, signUp, signOut }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
