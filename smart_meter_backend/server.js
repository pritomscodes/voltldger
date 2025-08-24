const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const crypto = require('crypto');

// Initialize Express app
const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO server
const io = new Server(server, {
    cors: {
        origin: '*', 
        methods: ['GET', 'POST'],
    },
});

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for real-time data
let realTimeData = {
    totalEnergy: 0, 
    totalBill: 0,
};

// Blockchain simulation (fake data)
let blockchain = [];
let lastBlockHash = '0';

// Constants for billing
const TAKA_PER_UNIT = 5.5;
const KWH_PER_UNIT = 1000;

const createBlock = (totalEnergy, totalBill, timestamp) => {
    const index = blockchain.length + 1;
    const transactionId = crypto.randomBytes(8).toString('hex');
    const previousHash = lastBlockHash;
    const newHash = crypto.createHash('sha256').update(`${index}${timestamp}${totalEnergy}${totalBill}${transactionId}${previousHash}`).digest('hex');

    const block = {
        index,
        timestamp,
        data: {
            totalEnergy,
            totalBill,
        },
        transactionId,
        previousHash,
        hash: newHash,
    };

    blockchain.push(block);
    lastBlockHash = newHash;

    // Keep only the last 4 blocks (simulate minute summaries)
    if (blockchain.length > 4) {
        blockchain.shift();
    }

    return block;
};

// POST endpoint to receive real-time data from the ESP32 smart meter
app.post('/api/meter', (req, res) => {
    try {
        const { voltage, current, power, energy } = req.body;

        // Calculate the real-time bill
        const billTaka = (energy / KWH_PER_UNIT) * TAKA_PER_UNIT;

        // Update total energy and bill
        realTimeData.totalEnergy += energy;
        realTimeData.totalBill += billTaka;

        // Current timestamp
        const timestamp = new Date().toLocaleString();

        // Emit real-time data to the frontend
        io.emit('realTimeData', {
            voltage,
            current,
            power,
            energy,
            unit: energy / KWH_PER_UNIT,
            realTimeBill: billTaka,
        });

        // Create a new block in the blockchain with total energy and total bill
        const newBlock = createBlock(realTimeData.totalEnergy, realTimeData.totalBill, timestamp);

        // Emit blockchain data (fake transaction IDs and hashes)
        io.emit('minuteBlockData', {
            energyKWh: energy,
            billTaka: billTaka,
            timestamp: timestamp,
            transactionId: newBlock.transactionId,
            previousHash: newBlock.previousHash,
            newHash: newBlock.hash,
        });

        // Emit monthly data (Always 0)
        io.emit('monthlyData', {
            totalEnergy: 0,
            totalBill: 0,
        });

        res.status(200).json({ message: 'Data received and emitted successfully' });
    } catch (error) {
        console.error('Error in /api/meter:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Send real-time data to the client upon connection
    socket.emit('realTimeData', {
        voltage: 0,
        current: 0,
        power: 0,
        energy: 0,
        unit: 0,
        realTimeBill: 0,
    });

    // Send monthly data (Always 0)
    socket.emit('monthlyData', {
        totalEnergy: 0,
        totalBill: 0,
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Start the server
const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://192.168.43.44:${PORT}`);
});
