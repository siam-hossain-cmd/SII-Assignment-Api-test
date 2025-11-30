import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get('/events');
                setEvents(response.data.data);
            } catch (error) {
                console.error('Error fetching events:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) return <div className="text-center mt-10">Loading events...</div>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-center">Upcoming Events</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map(event => (
                    <div key={event.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
                        <h2 className="text-xl font-bold mb-2 text-blue-600">{event.name}</h2>
                        <p className="text-gray-600 mb-1"><strong>Date:</strong> {event.date}</p>
                        <p className="text-gray-600 mb-1"><strong>Location:</strong> {event.location}</p>
                        <p className="text-gray-600 mb-4">
                            <strong>Seats:</strong> {event.availableSeats} / {event.totalSeats}
                        </p>
                        {event.availableSeats > 0 ? (
                            <Link
                                to={`/book/${event.id}`}
                                className="block w-full text-center bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
                                state={{ event }}
                            >
                                Book Now
                            </Link>
                        ) : (
                            <button disabled className="block w-full text-center bg-gray-400 text-white py-2 rounded cursor-not-allowed">
                                Sold Out
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventList;
