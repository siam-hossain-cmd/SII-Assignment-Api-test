import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventList from './pages/EventList';
import BookingPage from './pages/BookingPage';
import ViewBookings from './pages/ViewBookings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<EventList />} />
            <Route path="/book/:eventId" element={<BookingPage />} />
            <Route path="/bookings" element={<ViewBookings />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-white p-4 text-center">
          &copy; {new Date().getFullYear()} Event Booking System
        </footer>
      </div>
    </Router>
  );
}

export default App;
