const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(morgan('dev')); // Logs requests to the terminal (e.g. "GET /api/events 200")
app.use(cors());
app.use(express.json());

// Routes
const eventsRoutes = require('./routes/events');
const bookingsRoutes = require('./routes/bookings');

app.use('/api/events', eventsRoutes);
app.use('/api/bookings', bookingsRoutes);

// Root route
app.get('/', (req, res) => {
    res.send('Event Booking System API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
