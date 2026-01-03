import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

const AuthContext = createContext()

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    // TEMPORARY: Mock user set for testing (auth disabled)
    const [user, setUser] = useState({
        id: 'test-user-123',
        email: 'test@example.com',
        name: 'Test User',
        role: 'user'
    })
    const [loading, setLoading] = useState(false) // Set to false to skip loading
    const navigate = useNavigate()

    useEffect(() => {
        // checkAuth() // Disabled for testing
    }, [])

    const checkAuth = async () => {
        // TEMPORARY: Auth check disabled for testing
        /* ORIGINAL CODE - UNCOMMENT TO RE-ENABLE
        const token = localStorage.getItem('token')
        if (token) {
            try {
                const response = await api.get('/auth/me')
                setUser(response.data.user)
            } catch (error) {
                console.error('Auth check failed:', error)
                localStorage.removeItem('token')
            }
        }
        setLoading(false)
        */
    }

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password })
            localStorage.setItem('token', response.data.token)
            setUser(response.data.user)
            navigate('/')
            return { success: true }
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Login failed'
            }
        }
    }

    const register = async (userData) => {
        try {
            const response = await api.post('/auth/register', userData)
            localStorage.setItem('token', response.data.token)
            setUser(response.data.user)
            navigate('/')
            return { success: true }
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Registration failed'
            }
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
        navigate('/login')
    }

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin'
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
