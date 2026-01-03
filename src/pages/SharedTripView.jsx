import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function SharedTripView() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Shared Trip</h1>
                    <p>View shared trip details - Coming soon</p>
                </main>
            </div>
        </div>
    )
}

export default SharedTripView
