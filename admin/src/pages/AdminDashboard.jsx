import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Create Event Card */}
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
                    <h2 className="text-xl font-bold mb-2 text-blue-600">Create New Event</h2>
                    <p className="text-gray-600 mb-4">Add a new event to the system.</p>
                    <Link
                        to="/create-event"
                        className="block w-full text-center bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
                    >
                        Go to Create Event
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
