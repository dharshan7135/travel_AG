import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Mail, Lock, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { validateEmail, validateRequired } from '../utils/validators'
import './Auth.css'

function Login() {
    const { login } = useAuth()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
        setServerError('')
    }

    const validate = () => {
        const newErrors = {}

        if (!validateRequired(formData.email)) {
            newErrors.email = 'Email is required'
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Invalid email address'
        }

        if (!validateRequired(formData.password)) {
            newErrors.password = 'Password is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validate()) return

        setLoading(true)
        const result = await login(formData.email, formData.password)
        setLoading(false)

        if (!result.success) {
            setServerError(result.error)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-background"></div>

            <div className="auth-content">
                <div className="auth-card glass">
                    <div className="auth-header">
                        <div className="auth-logo">
                            <Compass size={48} className="logo-icon" />
                            <h1 className="gradient-text">GlobeTrotter</h1>
                        </div>
                        <p className="auth-subtitle">Welcome back! Sign in to continue your journey</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {serverError && (
                            <div className="error-banner">
                                <AlertCircle size={20} />
                                <span>{serverError}</span>
                            </div>
                        )}

                        <div className="input-group">
                            <label className="input-label">Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={20} className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="input input-with-icon"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            {errors.email && <span className="input-error">{errors.email}</span>}
                        </div>

                        <div className="input-group">
                            <label className="input-label">Password</label>
                            <div className="input-wrapper">
                                <Lock size={20} className="input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="input input-with-icon"
                                    placeholder="Enter your password"
                                />
                            </div>
                            {errors.password && <span className="input-error">{errors.password}</span>}
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg auth-submit"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                        <div className="auth-divider">
                            <span>Don't have an account?</span>
                        </div>

                        <Link to="/register" className="btn btn-outline btn-lg">
                            Create Account
                        </Link>
                    </form>
                </div>

                <div className="auth-features">
                    <div className="feature-item">
                        <div className="feature-icon">🗺️</div>
                        <h3>Plan Perfect Trips</h3>
                        <p>Organize multi-city adventures with ease</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">💰</div>
                        <h3>Track Budgets</h3>
                        <p>Stay on top of your travel expenses</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">🌍</div>
                        <h3>Discover Places</h3>
                        <p>Explore destinations and activities</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
