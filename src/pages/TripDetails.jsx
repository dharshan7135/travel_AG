import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function TripDetails() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Trip Details</h1>
                    <p>Detailed trip view with itinerary - Coming soon</p>
                </main>
            </div>
        </div>
    )
}

export default TripDetails
