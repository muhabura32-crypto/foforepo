import React, { createContext, useState, useEffect, useContext } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUserLoggedIn()
  }, [])

  const checkUserLoggedIn = async () => {
    try {
      const response = await axios.get('/api/auth/me')
      setCurrentUser(response.data.user)
    } catch (error) {
      setCurrentUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    const response = await axios.post('/api/auth/login', { email, password }, {
      withCredentials: true
    })
    setCurrentUser(response.data.user)
    return response.data
  }

  const register = async (full_name, email, password, role) => {
    const response = await axios.post('/api/auth/register', { full_name, email, password, role }, {
      withCredentials: true
    })
    return response.data
  }

  const logout = async () => {
    await axios.post('/api/auth/logout', {}, {
      withCredentials: true
    })
    setCurrentUser(null)
  }

  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    checkUserLoggedIn
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}