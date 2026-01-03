import { createContext, useContext, useState, useCallback } from 'react'
import api from '../utils/api'

const TripContext = createContext()

export const useTrip = () => {
    const context = useContext(TripContext)
    if (!context) {
        throw new Error('useTrip must be used within TripProvider')
    }
    return context
}

export const TripProvider = ({ children }) => {
    const [trips, setTrips] = useState([])
    const [currentTrip, setCurrentTrip] = useState(null)
    const [loading, setLoading] = useState(false)

    const fetchTrips = useCallback(async () => {
        setLoading(true)
        try {
            const response = await api.get('/trips')
            setTrips(response.data.trips)
        } catch (error) {
            console.error('Failed to fetch trips:', error)
        } finally {
            setLoading(false)
        }
    }, [])

    const fetchTrip = useCallback(async (tripId) => {
        setLoading(true)
        try {
            const response = await api.get(`/trips/${tripId}`)
            setCurrentTrip(response.data.trip)
            return response.data.trip
        } catch (error) {
            console.error('Failed to fetch trip:', error)
            return null
        } finally {
            setLoading(false)
        }
    }, [])

    const createTrip = async (tripData) => {
        try {
            const response = await api.post('/trips', tripData)
            setTrips(prev => [...prev, response.data.trip])
            return { success: true, trip: response.data.trip }
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to create trip'
            }
        }
    }

    const updateTrip = async (tripId, tripData) => {
        try {
            const response = await api.put(`/trips/${tripId}`, tripData)
            setTrips(prev => prev.map(t => t._id === tripId ? response.data.trip : t))
            if (currentTrip?._id === tripId) {
                setCurrentTrip(response.data.trip)
            }
            return { success: true, trip: response.data.trip }
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to update trip'
            }
        }
    }

    const deleteTrip = async (tripId) => {
        try {
            await api.delete(`/trips/${tripId}`)
            setTrips(prev => prev.filter(t => t._id !== tripId))
            if (currentTrip?._id === tripId) {
                setCurrentTrip(null)
            }
            return { success: true }
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to delete trip'
            }
        }
    }

    const value = {
        trips,
        currentTrip,
        loading,
        fetchTrips,
        fetchTrip,
        createTrip,
        updateTrip,
        deleteTrip,
        setCurrentTrip
    }

    return <TripContext.Provider value={value}>{children}</TripContext.Provider>
}
