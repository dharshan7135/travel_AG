import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreateTrip from './pages/CreateTrip'
import ItineraryBuilder from './pages/ItineraryBuilder'
import TripsList from './pages/TripsList'
import TripDetails from './pages/TripDetails'
import CalendarView from './pages/CalendarView'
import CitySearch from './pages/CitySearch'
import ActivitySearch from './pages/ActivitySearch'
import CommunityTrips from './pages/CommunityTrips'
import SharedTripView from './pages/SharedTripView'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'

// Components
import ProtectedRoute from './components/ProtectedRoute'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
    const { loading } = useAuth()

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '100vh' }}>
                <LoadingSpinner />
            </div>
        )
    }

    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/trips" element={<ProtectedRoute><TripsList /></ProtectedRoute>} />
            <Route path="/trips/new" element={<ProtectedRoute><CreateTrip /></ProtectedRoute>} />
            <Route path="/trips/:id" element={<ProtectedRoute><TripDetails /></ProtectedRoute>} />
            <Route path="/trips/:id/builder" element={<ProtectedRoute><ItineraryBuilder /></ProtectedRoute>} />
            <Route path="/calendar" element={<ProtectedRoute><CalendarView /></ProtectedRoute>} />
            <Route path="/search/cities" element={<ProtectedRoute><CitySearch /></ProtectedRoute>} />
            <Route path="/search/activities" element={<ProtectedRoute><ActivitySearch /></ProtectedRoute>} />
            <Route path="/community" element={<ProtectedRoute><CommunityTrips /></ProtectedRoute>} />
            <Route path="/community/:id" element={<ProtectedRoute><SharedTripView /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute requireAdmin>
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App
