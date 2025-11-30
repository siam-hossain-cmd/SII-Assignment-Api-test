import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import CreateEvent from './pages/CreateEvent';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <nav className="bg-gray-800 p-4 text-white shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">Event Admin</Link>
          </div>
        </nav>
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/create-event" element={<CreateEvent />} />
          </Routes>
        </main>
        <footer className="bg-gray-900 text-white p-4 text-center">
          &copy; {new Date().getFullYear()} Event Booking Admin
        </footer>
      </div>
    </Router>
  );
}

export default App;
