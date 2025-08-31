// backend/server.js

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors'); // Import the cors package

const app = express();
const port = 3000; // Our server will run on port 3000

// Middleware
app.use(express.json()); // To parse JSON request bodies
app.use(cors()); // Enable CORS for all routes

// Database setup
// Connect to a new database file named 'salon_bookings.db'
const db = new sqlite3.Database('./salon_bookings.db', (err) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Create the appointments table if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            service TEXT NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            message TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (createErr) => {
            if (createErr) {
                console.error('Error creating table:', createErr.message);
            } else {
                console.log('Appointments table ready.');
            }
        });
    }
});

// API Endpoint to handle appointment requests (POST /api/appointments)
app.post('/api/appointments', (req, res) => {
    const { name, email, phone, service, date, time, message } = req.body;

    // Basic validation
    if (!name || !email || !service || !date || !time) {
        return res.status(400).json({ error: 'Please provide name, email, service, date, and time.' });
    }

    const sql = `INSERT INTO appointments (name, email, phone, service, date, time, message) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.run(sql, [name, email, phone, service, date, time, message], function(err) {
        if (err) {
            console.error('Error inserting appointment:', err.message);
            return res.status(500).json({ error: 'Failed to book appointment.' });
        }
        console.log(`A row has been inserted with rowid ${this.lastID}`);
        res.status(201).json({ message: 'Appointment requested successfully!', appointmentId: this.lastID });
    });
});

// Optional: API Endpoint to get all appointments (GET /api/appointments)
// This could be for your salon staff to view bookings
app.get('/api/appointments', (req, res) => {
    const sql = `SELECT * FROM appointments ORDER BY date DESC, time DESC`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error('Error retrieving appointments:', err.message);
            return res.status(500).json({ error: 'Failed to retrieve appointments.' });
        }
        res.json(rows);
    });
});


// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        }
        console.log('Database connection closed.');
        process.exit(0);
    });
});