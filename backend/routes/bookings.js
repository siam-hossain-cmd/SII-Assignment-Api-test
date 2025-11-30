const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET /api/bookings - List all bookings
router.get('/', async (req, res) => {
    try {
        const bookingsSnapshot = await db.collection('bookings').get();
        const bookings = [];
        bookingsSnapshot.forEach(doc => {
            bookings.push({ id: doc.id, ...doc.data() });
        });
        res.status(200).json({
            success: true,
            message: 'Bookings fetched successfully',
            data: bookings
        });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch bookings',
            error: error.message
        });
    }
});

// POST /api/bookings - Create a new booking
router.post('/', async (req, res) => {
    const { eventId, userName, seats } = req.body;

    if (!eventId || !userName || !seats || seats <= 0) {
        return res.status(400).json({ error: 'Invalid booking data' });
    }

    try {
        const eventRef = db.collection('events').doc(eventId);

        await db.runTransaction(async (t) => {
            const eventDoc = await t.get(eventRef);
            if (!eventDoc.exists) {
                throw new Error('Event not found');
            }

            const eventData = eventDoc.data();
            if (eventData.availableSeats < seats) {
                throw new Error('Not enough seats available');
            }

            const newAvailableSeats = eventData.availableSeats - seats;
            t.update(eventRef, { availableSeats: newAvailableSeats });

            const bookingRef = db.collection('bookings').doc();
            t.set(bookingRef, {
                eventId,
                eventName: eventData.name, // Storing name for easier display
                userName,
                seats,
                bookingTime: new Date().toISOString()
            });
        });

        res.status(201).json({
            success: true,
            message: 'Booking successful'
        });
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to create booking'
        });
    }
});

// DELETE /api/bookings/:id - Delete a booking
router.delete('/:id', async (req, res) => {
    const bookingId = req.params.id;

    try {
        const bookingRef = db.collection('bookings').doc(bookingId);

        await db.runTransaction(async (t) => {
            const bookingDoc = await t.get(bookingRef);
            if (!bookingDoc.exists) {
                throw new Error('Booking not found');
            }

            const bookingData = bookingDoc.data();
            const eventRef = db.collection('events').doc(bookingData.eventId);
            const eventDoc = await t.get(eventRef);

            if (eventDoc.exists) {
                const eventData = eventDoc.data();
                t.update(eventRef, { availableSeats: eventData.availableSeats + bookingData.seats });
            }

            t.delete(bookingRef);
        });

        res.status(200).json({
            success: true,
            message: 'Booking deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting booking:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to delete booking'
        });
    }
});

module.exports = router;
