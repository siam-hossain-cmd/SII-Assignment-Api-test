# Event Booking System API Documentation

## Table of Contents
1. [API Purpose and Description](#1-api-purpose-and-description)
2. [Technology Stack](#2-technology-stack)
3. [Base URL](#3-base-url)
4. [Authentication](#4-authentication)
5. [Error Handling](#5-error-handling)
6. [API Endpoints](#6-api-endpoints)
7. [Code Implementation](#7-code-implementation)

---

## 1. API Purpose and Description

The **Event Booking System API** is a RESTful web service designed to manage events and user bookings efficiently. This API enables:

- **Event Management**: Administrators can create and manage events with details such as name, date, location, and seat capacity
- **Booking Management**: Users can view available events, book seats, and cancel bookings
- **Real-time Seat Tracking**: The system automatically updates available seats when bookings are created or deleted
- **Data Persistence**: All data is stored in Firebase Firestore, providing real-time synchronization and scalability

### Key Features
✅ Create and list events  
✅ Book seats for events with automatic seat availability updates  
✅ Cancel bookings with automatic seat restoration  
✅ Transaction-based operations to prevent race conditions  
✅ Comprehensive error handling and validation  
✅ RESTful API design following industry best practices  

---

## 2. Technology Stack

The API is built using the following technologies:

| Technology | Version | Purpose |
|:-----------|:--------|:--------|
| **Node.js** | Latest | JavaScript runtime environment |
| **Express.js** | 5.1.0 | Web application framework |
| **Firebase Admin SDK** | 13.6.0 | Database and authentication |
| **Firestore** | - | NoSQL cloud database |
| **CORS** | 2.8.5 | Cross-Origin Resource Sharing |
| **Morgan** | 1.10.1 | HTTP request logger |
| **Dotenv** | 17.2.3 | Environment variable management |

---

## 3. Base URL

All API requests should be made to the following base URL:

```
http://localhost:5001/api
```

**Example Request:**
```bash
GET http://localhost:5001/api/events
```

---

## 4. Authentication

**Current Implementation:** The API is **public** and does not require authentication for demonstration purposes.

**Authentication Method:** None (Public API)

> **Note for Production:** In a production environment, this API should implement authentication using:
> - Firebase Authentication with Bearer tokens
> - JWT (JSON Web Tokens) for session management
> - Role-based access control (RBAC) for admin vs. user permissions

**Future Authentication Header Example:**
```
Authorization: Bearer <firebase_id_token>
```

---

## 5. Error Handling

The API uses standard HTTP status codes to indicate the success or failure of requests. All error responses follow a consistent JSON format.

### HTTP Status Codes

| Status Code | Description |
|:------------|:------------|
| `200 OK` | The request was successful |
| `201 Created` | A new resource was successfully created |
| `400 Bad Request` | The request was invalid or missing required parameters |
| `404 Not Found` | The requested resource could not be found |
| `500 Internal Server Error` | An unexpected error occurred on the server |

### Error Response Format

All error responses follow this standardized format:

```json
{
  "success": false,
  "message": "Human-readable error description",
  "error": "Detailed technical error message (optional)"
}
```

### Common Error Examples

**1. Missing Required Fields (400)**
```json
{
  "error": "Missing required fields"
}
```

**2. Invalid Booking Data (400)**
```json
{
  "error": "Invalid booking data"
}
```

**3. Insufficient Seats (500)**
```json
{
  "success": false,
  "message": "Not enough seats available"
}
```

**4. Resource Not Found (500)**
```json
{
  "success": false,
  "message": "Event not found"
}
```

---

## 6. API Endpoints

### A. Events Endpoints

#### 1. GET /api/events - List All Events

Retrieves a list of all available events from the database.

**Request:**
```http
GET /api/events HTTP/1.1
Host: localhost:5001
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Events fetched successfully",
  "data": [
    {
      "id": "event_id_123",
      "name": "Tech Conference 2025",
      "date": "2025-12-04",
      "location": "Convention Center",
      "totalSeats": 100,
      "availableSeats": 98
    },
    {
      "id": "event_id_456",
      "name": "Music Festival",
      "date": "2025-06-15",
      "location": "City Park",
      "totalSeats": 500,
      "availableSeats": 500
    }
  ]
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Failed to fetch events",
  "error": "Firestore connection error"
}
```

---

#### 2. POST /api/events - Create a New Event

Creates a new event in the system with specified details.

**Request:**
```http
POST /api/events HTTP/1.1
Host: localhost:5001
Content-Type: application/json

{
  "name": "Music Festival",
  "date": "2025-06-15",
  "location": "City Park",
  "totalSeats": 500
}
```

**Request Body Parameters:**

| Field | Type | Required | Description |
|:------|:-----|:---------|:------------|
| `name` | String | Yes | Name of the event |
| `date` | String | Yes | Event date (YYYY-MM-DD format) |
| `location` | String | Yes | Event location |
| `totalSeats` | Number | Yes | Total number of seats available |

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": "new_event_id_789",
    "name": "Music Festival",
    "date": "2025-06-15",
    "location": "City Park",
    "totalSeats": 500,
    "availableSeats": 500
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Missing required fields"
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "message": "Failed to create event",
  "error": "Database write error"
}
```

---

### B. Bookings Endpoints

#### 1. GET /api/bookings - List All Bookings

Retrieves a list of all bookings in the system.

**Request:**
```http
GET /api/bookings HTTP/1.1
Host: localhost:5001
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Bookings fetched successfully",
  "data": [
    {
      "id": "booking_id_789",
      "eventId": "event_id_123",
      "eventName": "Tech Conference 2025",
      "userName": "John Doe",
      "seats": 2,
      "bookingTime": "2025-11-30T10:00:00.000Z"
    },
    {
      "id": "booking_id_101",
      "eventId": "event_id_456",
      "eventName": "Music Festival",
      "userName": "Jane Smith",
      "seats": 4,
      "bookingTime": "2025-11-30T11:30:00.000Z"
    }
  ]
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Failed to fetch bookings",
  "error": "Database connection error"
}
```

---

#### 2. POST /api/bookings - Create a Booking

Books seats for a specific event. This endpoint uses Firestore transactions to ensure data consistency and prevent race conditions when multiple users book simultaneously.

**Request:**
```http
POST /api/bookings HTTP/1.1
Host: localhost:5001
Content-Type: application/json

{
  "eventId": "event_id_123",
  "userName": "Jane Smith",
  "seats": 2
}
```

**Request Body Parameters:**

| Field | Type | Required | Description |
|:------|:-----|:---------|:------------|
| `eventId` | String | Yes | ID of the event to book |
| `userName` | String | Yes | Name of the person booking |
| `seats` | Number | Yes | Number of seats to book (must be > 0) |

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Booking successful"
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Invalid booking data"
}
```

**Error Response (500 - Event Not Found):**
```json
{
  "success": false,
  "message": "Event not found"
}
```

**Error Response (500 - Insufficient Seats):**
```json
{
  "success": false,
  "message": "Not enough seats available"
}
```

**Behavior:**
- Automatically decreases `availableSeats` for the event
- Stores the event name with the booking for easier display
- Records the booking timestamp
- Uses Firestore transactions to prevent double-booking

---

#### 3. DELETE /api/bookings/:id - Delete a Booking

Cancels a booking and restores the seats to the event's available seat count.

**Request:**
```http
DELETE /api/bookings/booking_id_789 HTTP/1.1
Host: localhost:5001
```

**URL Parameters:**

| Parameter | Type | Required | Description |
|:----------|:-----|:---------|:------------|
| `id` | String | Yes | The ID of the booking to delete |

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

**Error Response (500 - Booking Not Found):**
```json
{
  "success": false,
  "message": "Booking not found"
}
```

**Error Response (500 - General Error):**
```json
{
  "success": false,
  "message": "Failed to delete booking",
  "error": "Transaction failed"
}
```

**Behavior:**
- Restores seats to the event's `availableSeats` count
- Uses Firestore transactions to ensure data consistency
- Deletes the booking record from the database

---

## 7. Code Implementation

This section showcases the actual code implementation of the API.

### 7.1 Server Configuration (server.js)

The main server file sets up Express, middleware, and routes.

```javascript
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
```

**Key Features:**
- **Morgan**: Logs all HTTP requests for debugging
- **CORS**: Enables cross-origin requests from frontend applications
- **Express.json()**: Parses incoming JSON request bodies
- **Modular routing**: Separates events and bookings into different route files

---

### 7.2 Firebase Configuration (config/firebase.js)

Initializes Firebase Admin SDK and exports the Firestore database instance.

```javascript
const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = db;
```

**Purpose:**
- Initializes Firebase Admin SDK with service account credentials
- Creates a Firestore database instance
- Exports the database for use in route handlers

---

### 7.3 Events Routes (routes/events.js)

Handles all event-related API endpoints.

```javascript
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
```

**Implementation Details:**
- **Input Validation**: Checks for required fields before processing
- **Error Handling**: Try-catch blocks with detailed error messages
- **Data Transformation**: Converts Firestore documents to JSON objects
- **Consistent Response Format**: All responses follow the same structure

---

### 7.4 Bookings Routes (routes/bookings.js)

Handles all booking-related API endpoints with transaction support.

```javascript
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
```

**Advanced Features:**
- **Firestore Transactions**: Ensures atomic operations for booking creation and deletion
- **Race Condition Prevention**: Transactions prevent double-booking scenarios
- **Automatic Seat Management**: Updates event seat availability automatically
- **Data Denormalization**: Stores event name with booking for efficient queries
- **Comprehensive Validation**: Checks for valid event IDs, seat availability, and input data

---

### 7.5 Package Dependencies (package.json)

```json
{
  "name": "backend",
  "version": "1.0.0",
  "description": "Event Booking System API",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^17.2.3",
    "express": "^5.1.0",
    "firebase-admin": "^13.6.0",
    "morgan": "^1.10.1"
  }
}
```

---

## Summary

This API provides a complete event booking system with the following capabilities:

✅ **RESTful Design**: Follows REST principles with proper HTTP methods and status codes  
✅ **Data Validation**: Comprehensive input validation on all endpoints  
✅ **Error Handling**: Consistent error responses with meaningful messages  
✅ **Transaction Support**: Uses Firestore transactions to prevent race conditions  
✅ **Scalable Architecture**: Modular code structure with separated concerns  
✅ **Production-Ready**: Includes logging, CORS support, and environment configuration  

**Total Endpoints:** 5  
**Database:** Firebase Firestore  
**Framework:** Express.js  
**Authentication:** Public (no authentication required for demonstration)
