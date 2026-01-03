import { NavLink } from 'react-router-dom'
import { Home, Map, Calendar, Search, Users, User as UserIcon, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Sidebar.css'

function Sidebar() {
    const { isAdmin } = useAuth()

    const navItems = [
        { path: '/', icon: Home, label: 'Dashboard' },
        { path: '/trips', icon: Map, label: 'My Trips' },
        { path: '/calendar', icon: Calendar, label: 'Calendar' },
        { path: '/search/cities', icon: Search, label: 'Search' },
        { path: '/community', icon: Users, label: 'Community' },
        { path: '/profile', icon: UserIcon, label: 'Profile' }
    ]

    if (isAdmin) {
        navItems.push({ path: '/admin', icon: LayoutDashboard, label: 'Admin' })
    }

    return (
        <aside className="sidebar glass">
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                            `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`
                        }
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar
