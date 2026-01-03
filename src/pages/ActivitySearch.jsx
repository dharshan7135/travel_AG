import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function ActivitySearch() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Search Activities</h1>
                    <p>Search and discover activities - Coming soon</p>
                </main>
            </div>
        </div>
    )
}

export default ActivitySearch
