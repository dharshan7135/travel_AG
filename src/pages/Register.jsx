import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Mail, Lock, User, Phone, MapPin, Upload, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { validateEmail, validatePhone, validatePassword, validateRequired } from '../utils/validators'
import './Auth.css'

function Register() {
    const { register } = useAuth()
    const [currentStep, setCurrentStep] = useState(1)
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        city: '',
        country: '',
        password: '',
        confirmPassword: '',
        photo: null
    })
    const [photoPreview, setPhotoPreview] = useState(null)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
        setServerError('')
    }

    const handlePhotoChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFormData(prev => ({ ...prev, photo: file }))
            const reader = new FileReader()
            reader.onloadend = () => {
                setPhotoPreview(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const validateStep1 = () => {
        const newErrors = {}

        if (!validateRequired(formData.firstName)) {
            newErrors.firstName = 'First name is required'
        }
        if (!validateRequired(formData.lastName)) {
            newErrors.lastName = 'Last name is required'
        }
        if (!validateRequired(formData.email)) {
            newErrors.email = 'Email is required'
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Invalid email address'
        }
        if (!validateRequired(formData.phone)) {
            newErrors.phone = 'Phone number is required'
        } else if (!validatePhone(formData.phone)) {
            newErrors.phone = 'Invalid phone number'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const validateStep2 = () => {
        const newErrors = {}

        if (!validateRequired(formData.city)) {
            newErrors.city = 'City is required'
        }
        if (!validateRequired(formData.country)) {
            newErrors.country = 'Country is required'
        }
        if (!validateRequired(formData.password)) {
            newErrors.password = 'Password is required'
        } else {
            const passwordValidation = validatePassword(formData.password)
            if (!passwordValidation.isValid) {
                newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number'
            }
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleNext = () => {
        if (validateStep1()) {
            setCurrentStep(2)
        }
    }

    const handleBack = () => {
        setCurrentStep(1)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateStep2()) return

        setLoading(true)

        // Create FormData for file upload
        const submitData = new FormData()
        Object.keys(formData).forEach(key => {
            if (key !== 'confirmPassword' && formData[key]) {
                submitData.append(key, formData[key])
            }
        })

        const result = await register(submitData)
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
                        <p className="auth-subtitle">Create your account and start exploring</p>
                    </div>

                    <div className="step-indicator">
                        <div className={`step ${currentStep >= 1 ? 'step-active' : ''}`}>1</div>
                        <div className="step-line"></div>
                        <div className={`step ${currentStep >= 2 ? 'step-active' : ''}`}>2</div>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {serverError && (
                            <div className="error-banner">
                                <AlertCircle size={20} />
                                <span>{serverError}</span>
                            </div>
                        )}

                        {currentStep === 1 && (
                            <>
                                <div className="photo-upload">
                                    <div className="photo-preview">
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="Profile" />
                                        ) : (
                                            <User size={40} />
                                        )}
                                    </div>
                                    <label className="btn btn-secondary btn-sm">
                                        <Upload size={16} />
                                        Upload Photo
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handlePhotoChange}
                                            hidden
                                        />
                                    </label>
                                </div>

                                <div className="input-row">
                                    <div className="input-group">
                                        <label className="input-label">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="input"
                                            placeholder="John"
                                        />
                                        {errors.firstName && <span className="input-error">{errors.firstName}</span>}
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="input"
                                            placeholder="Doe"
                                        />
                                        {errors.lastName && <span className="input-error">{errors.lastName}</span>}
                                    </div>
                                </div>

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
                                            placeholder="john.doe@example.com"
                                        />
                                    </div>
                                    {errors.email && <span className="input-error">{errors.email}</span>}
                                </div>

                                <div className="input-group">
                                    <label className="input-label">Phone Number</label>
                                    <div className="input-wrapper">
                                        <Phone size={20} className="input-icon" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="input input-with-icon"
                                            placeholder="+1 234 567 8900"
                                        />
                                    </div>
                                    {errors.phone && <span className="input-error">{errors.phone}</span>}
                                </div>

                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="btn btn-primary btn-lg auth-submit"
                                >
                                    Next Step
                                </button>
                            </>
                        )}

                        {currentStep === 2 && (
                            <>
                                <div className="input-row">
                                    <div className="input-group">
                                        <label className="input-label">City</label>
                                        <div className="input-wrapper">
                                            <MapPin size={20} className="input-icon" />
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                className="input input-with-icon"
                                                placeholder="New York"
                                            />
                                        </div>
                                        {errors.city && <span className="input-error">{errors.city}</span>}
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Country</label>
                                        <input
                                            type="text"
                                            name="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                            className="input"
                                            placeholder="USA"
                                        />
                                        {errors.country && <span className="input-error">{errors.country}</span>}
                                    </div>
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
                                            placeholder="Create a password"
                                        />
                                    </div>
                                    {errors.password && <span className="input-error">{errors.password}</span>}
                                </div>

                                <div className="input-group">
                                    <label className="input-label">Confirm Password</label>
                                    <div className="input-wrapper">
                                        <Lock size={20} className="input-icon" />
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            className="input input-with-icon"
                                            placeholder="Confirm your password"
                                        />
                                    </div>
                                    {errors.confirmPassword && <span className="input-error">{errors.confirmPassword}</span>}
                                </div>

                                <div className="button-row">
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="btn btn-outline"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg"
                                        disabled={loading}
                                    >
                                        {loading ? 'Creating Account...' : 'Create Account'}
                                    </button>
                                </div>
                            </>
                        )}

                        <div className="auth-divider">
                            <span>Already have an account?</span>
                        </div>

                        <Link to="/login" className="btn btn-outline btn-lg">
                            Sign In
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register
