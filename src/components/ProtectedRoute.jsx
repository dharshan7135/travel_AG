import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, requireAdmin = false }) {
    // TEMPORARY: Authentication disabled for testing
    // const { isAuthenticated, isAdmin, loading } = useAuth()

    // if (loading) {
    //     return (
    //         <div className="flex-center" style={{ minHeight: '100vh' }}>
    //             <div className="spinner"></div>
    //         </div>
    //     )
    // }

    // if (!isAuthenticated) {
    //     return <Navigate to="/login" replace />
    // }

    // if (requireAdmin && !isAdmin) {
    //     return <Navigate to="/" replace />
    // }

    return children
}

export default ProtectedRoute
