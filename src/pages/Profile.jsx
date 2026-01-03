import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { useAuth } from '../context/AuthContext'

function Profile() {
    const { user } = useAuth()

    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Profile</h1>
                    <div className="card">
                        <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Location:</strong> {user?.city}, {user?.country}</p>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Profile
