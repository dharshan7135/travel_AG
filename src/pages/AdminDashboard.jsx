import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function AdminDashboard() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Admin Dashboard</h1>
                    <p>Analytics and platform statistics - Coming soon</p>
                    <div className="grid grid-2 mt-xl">
                        <div className="card">
                            <h3>Total Users</h3>
                            <p className="text-3xl font-bold gradient-text">1,234</p>
                        </div>
                        <div className="card">
                            <h3>Total Trips</h3>
                            <p className="text-3xl font-bold gradient-text">5,678</p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default AdminDashboard
