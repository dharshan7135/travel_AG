import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function CommunityTrips() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Community Trips</h1>
                    <p>Browse shared trips from the community - Coming soon</p>
                </main>
            </div>
        </div>
    )
}

export default CommunityTrips
