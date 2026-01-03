import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function ItineraryBuilder() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Itinerary Builder</h1>
                    <p>Build your detailed trip itinerary here - Coming soon with full drag-and-drop functionality</p>
                </main>
            </div>
        </div>
    )
}

export default ItineraryBuilder
