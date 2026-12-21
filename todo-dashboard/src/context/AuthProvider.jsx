import { useState, useEffect } from 'react'
import { AuthContext } from './authContext.js'
import { api, getToken, setToken } from '../utils/api.js'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Sans jeton enregistré, personne n'est connecté : inutile d'attendre le serveur
  const [isLoading, setIsLoading] = useState(() => Boolean(getToken()))

  // Au chargement : le jeton enregistré est-il encore valide ?
  useEffect(() => {
    if (!getToken()) return

    let ignore = false

    api('/auth/me')
      .then((data) => {
        if (!ignore) setUser(data.user)
      })
      .catch((error) => {
        // Jeton refusé : on l'efface. Serveur injoignable : on le garde pour plus tard
        if (!ignore && error.status === 401) setToken(null)
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  const login = async (email, password) => {
    const data = await api('/auth/login', { method: 'POST', body: { email, password } })
    setToken(data.token)
    setUser(data.user)
  }

  // Après l'inscription, on connecte directement la personne
  const register = async (name, email, password) => {
    await api('/auth/register', { method: 'POST', body: { name, email, password } })
    await login(email, password)
  }

  const logout = async () => {
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider