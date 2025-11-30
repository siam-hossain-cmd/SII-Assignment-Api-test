import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import api from '../api';

const BookingPage = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [event, setEvent] = useState(location.state?.event || null);
    const [userName, setUserName] = useState('');
    const [seats, setSeats] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!event) {
            // Fallback if event data wasn't passed via state (e.g. direct link)
            // Note: In a real app, we'd fetch the single event here. 
            // For now, we'll just redirect or show a placeholder if not found.
            // Since we don't have a GET /events/:id, we might need to fetch all and find.
            // But for simplicity, let's assume we came from the list.
            api.get('/events').then(res => {
                const found = res.data.data.find(e => e.id === eventId);
                if (found) setEvent(found);
            });
        }
    }, [eventId, event]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/bookings', {
                eventId,
                userName,
                seats: parseInt(seats)
            });
            alert('Booking Successful!');
            navigate('/bookings');
        } catch (err) {
            setError(err.response?.data?.error || 'Booking failed');
        } finally {
            setLoading(false);
        }
    };

    if (!event) return <div className="text-center mt-10">Loading event details...</div>;

    return (
        <div className="container mx-auto p-4 max-w-md">
            <h1 className="text-2xl font-bold mb-6 text-center">Book Event</h1>
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-xl font-bold mb-4 text-blue-600">{event.name}</h2>
                <p className="mb-2"><strong>Date:</strong> {event.date}</p>
                <p className="mb-4"><strong>Available Seats:</strong> {event.availableSeats}</p>

                {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Your Name</label>
                        <input
                            type="text"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="w-full p-2 border rounded focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2">Number of Seats</label>
                        <input
                            type="number"
                            min="1"
                            max={event.availableSeats}
                            value={seats}
                            onChange={(e) => setSeats(e.target.value)}
                            className="w-full p-2 border rounded focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full text-white py-2 rounded transition-colors ${loading ? 'bg-blue-300' : 'bg-blue-500 hover:bg-blue-600'}`}
                    >
                        {loading ? 'Booking...' : 'Confirm Booking'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BookingPage;
