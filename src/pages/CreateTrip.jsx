import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, DollarSign } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { useTrip } from '../context/TripContext'
import './CreateTrip.css'

function CreateTrip() {
    const navigate = useNavigate()
    const { createTrip } = useTrip()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        startingLocation: '',
        startDate: '',
        endDate: '',
        totalBudget: '',
        status: 'planning'
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const result = await createTrip(formData)
        setLoading(false)

        if (result.success) {
            navigate(`/trips/${result.trip._id}/builder`)
        } else {
            alert(result.error)
        }
    }

    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <div className="create-trip-container">
                        <h1>Create New Trip</h1>
                        <p className="text-secondary mb-xl">Plan your next adventure</p>

                        <form onSubmit={handleSubmit} className="create-trip-form card">
                            <div className="input-group">
                                <label className="input-label">Trip Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="input"
                                    placeholder="Summer Europe Tour 2026"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label className="input-label">
                                    <MapPin size={16} /> Starting Location
                                </label>
                                <input
                                    type="text"
                                    name="startingLocation"
                                    value={formData.startingLocation}
                                    onChange={handleChange}
                                    className="input"
                                    placeholder="New York, USA"
                                    required
                                />
                            </div>

                            <div className="input-row">
                                <div className="input-group">
                                    <label className="input-label">
                                        <Calendar size={16} /> Start Date
                                    </label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        className="input"
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label className="input-label">
                                        <Calendar size={16} /> End Date
                                    </label>
                                    <input
                                        type="date"
                                        name="endDate"
                                        value={formData.endDate}
                                        onChange={handleChange}
                                        className="input"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">
                                    <DollarSign size={16} /> Total Budget (Optional)
                                </label>
                                <input
                                    type="number"
                                    name="totalBudget"
                                    value={formData.totalBudget}
                                    onChange={handleChange}
                                    className="input"
                                    placeholder="5000"
                                />
                            </div>

                            <div className="button-row">
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="btn btn-outline"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    disabled={loading}
                                >
                                    {loading ? 'Creating...' : 'Create & Build Itinerary'}
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default CreateTrip
