import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function CitySearch() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Search Cities</h1>
                    <p>Search and discover cities - Coming soon</p>
                </main>
            </div>
        </div>
    )
}

export default CitySearch
