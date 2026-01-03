import { Calendar, MapPin, DollarSign, Edit, Trash2, Share2 } from 'lucide-react'
import { formatDate, formatCurrency } from '../utils/formatters'
import './TripCard.css'

function TripCard({ trip, onEdit, onDelete, onShare, onView }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'ongoing': return 'badge-primary'
            case 'upcoming': return 'badge-warning'
            case 'completed': return 'badge-success'
            default: return 'badge-secondary'
        }
    }

    return (
        <div className="trip-card card" onClick={onView}>
            {trip.image && (
                <div className="trip-card-image">
                    <img src={trip.image} alt={trip.name} />
                    <span className={`badge ${getStatusColor(trip.status)}`}>
                        {trip.status}
                    </span>
                </div>
            )}

            <div className="trip-card-content">
                <h3 className="trip-card-title">{trip.name}</h3>

                <div className="trip-card-info">
                    <div className="trip-info-item">
                        <Calendar size={16} />
                        <span>{formatDate(trip.startDate)} - {formatDate(trip.endDate)}</span>
                    </div>

                    <div className="trip-info-item">
                        <MapPin size={16} />
                        <span>{trip.startingLocation}</span>
                    </div>

                    {trip.totalBudget && (
                        <div className="trip-info-item">
                            <DollarSign size={16} />
                            <span>{formatCurrency(trip.totalBudget)}</span>
                        </div>
                    )}
                </div>

                <div className="trip-card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                        className="btn btn-ghost btn-sm"
                        onClick={onEdit}
                        title="Edit trip"
                    >
                        <Edit size={16} />
                    </button>
                    <button
                        className="btn btn-ghost btn-sm"
                        onClick={onShare}
                        title="Share trip"
                    >
                        <Share2 size={16} />
                    </button>
                    <button
                        className="btn btn-ghost btn-sm"
                        onClick={onDelete}
                        title="Delete trip"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TripCard
