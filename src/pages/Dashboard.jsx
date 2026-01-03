import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, TrendingUp, MapPin, Calendar } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import TripCard from '../components/TripCard'
import { useTrip } from '../context/TripContext'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

function Dashboard() {
    const { user } = useAuth()
    const { trips, fetchTrips } = useTrip()
    const navigate = useNavigate()
    const [stats, setStats] = useState({
        totalTrips: 0,
        citiesVisited: 0,
        upcomingTrips: 0
    })

    useEffect(() => {
        fetchTrips()
    }, [fetchTrips])

    useEffect(() => {
        if (trips.length > 0) {
            const citiesSet = new Set()
            trips.forEach(trip => {
                if (trip.itinerary) {
                    trip.itinerary.forEach(section => {
                        if (section.city) citiesSet.add(section.city)
                    })
                }
            })

            setStats({
                totalTrips: trips.length,
                citiesVisited: citiesSet.size,
                upcomingTrips: trips.filter(t => t.status === 'upcoming').length
            })
        }
    }, [trips])

    const regionalSuggestions = [
        {
            id: 1,
            name: 'Paris',
            country: 'France',
            image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
            description: 'City of Light'
        },
        {
            id: 2,
            name: 'Tokyo',
            country: 'Japan',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
            description: 'Modern meets Traditional'
        },
        {
            id: 3,
            name: 'New York',
            country: 'USA',
            image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
            description: 'The Big Apple'
        }
    ]

    const handleViewTrip = (tripId) => {
        navigate(`/trips/${tripId}`)
    }

    const handleEditTrip = (tripId) => {
        navigate(`/trips/${tripId}/builder`)
    }

    const handleDeleteTrip = async (tripId) => {
        if (window.confirm('Are you sure you want to delete this trip?')) {
            // Delete logic handled by context
            console.log('Delete trip:', tripId)
        }
    }

    const handleShareTrip = (tripId) => {
        console.log('Share trip:', tripId)
        alert('Share functionality coming soon!')
    }

    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    {/* Hero Banner */}
                    <section className="hero-banner" style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}>
                        <div className="hero-overlay"></div>
                        <div className="hero-content">
                            <h1 className="hero-title">
                                Welcome back, <span className="gradient-text">{user?.firstName}</span>
                            </h1>
                            <p className="hero-subtitle">Where would you like to go next?</p>
                            <div className="hero-search">
                                <input
                                    type="text"
                                    placeholder="Search cities, activities, or create a new trip..."
                                    className="hero-search-input"
                                />
                                <button className="btn btn-primary" onClick={() => navigate('/trips/new')}>
                                    <Plus size={20} />
                                    Plan New Trip
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Quick Stats */}
                    <section className="stats-section">
                        <div className="stat-card glass">
                            <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
                                <MapPin size={24} />
                            </div>
                            <div className="stat-content">
                                <h3>{stats.totalTrips}</h3>
                                <p>Total Trips</p>
                            </div>
                        </div>
                        <div className="stat-card glass">
                            <div className="stat-icon" style={{ background: 'var(--gradient-emerald)' }}>
                                <TrendingUp size={24} />
                            </div>
                            <div className="stat-content">
                                <h3>{stats.citiesVisited}</h3>
                                <p>Cities Explored</p>
                            </div>
                        </div>
                        <div className="stat-card glass">
                            <div className="stat-icon" style={{ background: 'var(--gradient-secondary)' }}>
                                <Calendar size={24} />
                            </div>
                            <div className="stat-content">
                                <h3>{stats.upcomingTrips}</h3>
                                <p>Upcoming Trips</p>
                            </div>
                        </div>
                    </section>

                    {/* Regional Suggestions */}
                    <section className="section">
                        <h2 className="section-title">Popular Destinations</h2>
                        <div className="destinations-grid">
                            {regionalSuggestions.map(destination => (
                                <div key={destination.id} className="destination-card card">
                                    <div className="destination-image">
                                        <img src={destination.image} alt={destination.name} />
                                    </div>
                                    <div className="destination-content">
                                        <h3>{destination.name}</h3>
                                        <p className="text-muted">{destination.country}</p>
                                        <p className="text-secondary">{destination.description}</p>
                                        <button className="btn btn-outline btn-sm mt-md">
                                            Explore
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* My Trips */}
                    <section className="section">
                        <div className="section-header">
                            <h2 className="section-title">My Trips</h2>
                            <button className="btn btn-primary" onClick={() => navigate('/trips/new')}>
                                <Plus size={20} />
                                Create Trip
                            </button>
                        </div>

                        {trips.length === 0 ? (
                            <div className="empty-state card">
                                <MapPin size={64} className="empty-icon" />
                                <h3>No trips yet</h3>
                                <p>Start planning your next adventure!</p>
                                <button className="btn btn-primary btn-lg mt-lg" onClick={() => navigate('/trips/new')}>
                                    <Plus size={20} />
                                    Plan Your First Trip
                                </button>
                            </div>
                        ) : (
                            <div className="trips-grid">
                                {trips.slice(0, 6).map(trip => (
                                    <TripCard
                                        key={trip._id}
                                        trip={trip}
                                        onView={() => handleViewTrip(trip._id)}
                                        onEdit={() => handleEditTrip(trip._id)}
                                        onDelete={() => handleDeleteTrip(trip._id)}
                                        onShare={() => handleShareTrip(trip._id)}
                                    />
                                ))}
                            </div>
                        )}

                        {trips.length > 6 && (
                            <div className="text-center mt-xl">
                                <button className="btn btn-outline" onClick={() => navigate('/trips')}>
                                    View All Trips
                                </button>
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </div>
    )
}

export default Dashboard
