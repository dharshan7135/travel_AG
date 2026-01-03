import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import TripCard from '../components/TripCard'
import { useTrip } from '../context/TripContext'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function TripsList() {
    const { trips, fetchTrips } = useTrip()
    const navigate = useNavigate()

    useEffect(() => {
        fetchTrips()
    }, [fetchTrips])

    const ongoing = trips.filter(t => t.status === 'ongoing')
    const upcoming = trips.filter(t => t.status === 'upcoming')
    const completed = trips.filter(t => t.status === 'completed')

    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>My Trips</h1>

                    <section className="section">
                        <h2>Ongoing Trips</h2>
                        <div className="trips-grid">
                            {ongoing.map(trip => (
                                <TripCard
                                    key={trip._id}
                                    trip={trip}
                                    onView={() => navigate(`/trips/${trip._id}`)}
                                    onEdit={() => navigate(`/trips/${trip._id}/builder`)}
                                    onDelete={() => { }}
                                    onShare={() => { }}
                                />
                            ))}
                        </div>
                    </section>

                    <section className="section">
                        <h2>Upcoming Trips</h2>
                        <div className="trips-grid">
                            {upcoming.map(trip => (
                                <TripCard
                                    key={trip._id}
                                    trip={trip}
                                    onView={() => navigate(`/trips/${trip._id}`)}
                                    onEdit={() => navigate(`/trips/${trip._id}/builder`)}
                                    onDelete={() => { }}
                                    onShare={() => { }}
                                />
                            ))}
                        </div>
                    </section>

                    <section className="section">
                        <h2>Completed Trips</h2>
                        <div className="trips-grid">
                            {completed.map(trip => (
                                <TripCard
                                    key={trip._id}
                                    trip={trip}
                                    onView={() => navigate(`/trips/${trip._id}`)}
                                    onEdit={() => navigate(`/trips/${trip._id}/builder`)}
                                    onDelete={() => { }}
                                    onShare={() => { }}
                                />
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    )
}

export default TripsList
