import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function CalendarView() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-container">
                <Sidebar />
                <main className="dashboard-main">
                    <h1>Calendar View</h1>
                    <p>Monthly calendar visualization - Coming soon</p>
                </main>
            </div>
        </div>
    )
}

export default CalendarView
