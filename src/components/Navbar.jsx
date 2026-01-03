import { Link } from 'react-router-dom'
import { Search, User, LogOut, Compass } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
    const { user, logout } = useAuth()

    return (
        <nav className="navbar glass">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <Compass size={32} className="logo-icon" />
                    <span className="gradient-text">GlobeTrotter</span>
                </Link>

                <div className="navbar-search">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search trips, cities, activities..."
                        className="search-input"
                    />
                </div>

                <div className="navbar-actions">
                    <Link to="/profile" className="navbar-user">
                        {user?.photo ? (
                            <img src={user.photo} alt={user.firstName} className="user-avatar" />
                        ) : (
                            <div className="user-avatar-placeholder">
                                <User size={20} />
                            </div>
                        )}
                        <span className="user-name">{user?.firstName}</span>
                    </Link>
                    <button onClick={logout} className="btn btn-ghost btn-sm">
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
