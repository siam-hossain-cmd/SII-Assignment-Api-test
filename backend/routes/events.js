const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET /api/events - List all events
router.get('/', async (req, res) => {
    try {
        const eventsSnapshot = await db.collection('events').get();
        const events = [];
        eventsSnapshot.forEach(doc => {
            events.push({ id: doc.id, ...doc.data() });
        });
        res.status(200).json({
            success: true,
            message: 'Events fetched successfully',
            data: events
        });
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch events',
            error: error.message
        });
    }
});

// POST /api/events - Create a new event
router.post('/', async (req, res) => {
    const { name, date, location, totalSeats } = req.body;

    if (!name || !date || !location || !totalSeats) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        const newEvent = {
            name,
            date,
            location,
            totalSeats: parseInt(totalSeats),
            availableSeats: parseInt(totalSeats) // Initially available = total
        };

        const docRef = await db.collection('events').add(newEvent);
        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: { id: docRef.id, ...newEvent }
        });
    } catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create event',
            error: error.message
        });
    }
});

module.exports = router;
