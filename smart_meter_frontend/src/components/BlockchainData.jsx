import React, { useEffect, useState } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import io from 'socket.io-client';
import { FaSyncAlt } from 'react-icons/fa';
import './BlockchainData.css';

// Initialize Socket.io client
const socket = io('http://192.168.43.44:3000'); // Backend server IP address

const BlockchainData = () => {
    const [blockchainData, setBlockchainData] = useState([]);
    const [monthlyData, setMonthlyData] = useState({ totalEnergy: 0, totalBill: 0 });

    useEffect(() => {
        socket.on('minuteBlockData', (data) => {
            setBlockchainData((prevData) => {
                const newData = [...prevData, data];
                if (newData.length > 4) {
                    newData.shift(); // Keep only the last 4 blocks
                }
                return newData;
            });
        });

        socket.on('monthlyData', (data) => {
            setMonthlyData(data);
        });

        return () => {
            socket.off('minuteBlockData');
            socket.off('monthlyData');
        };
    }, []);

    return (
        <Container fluid className="blockchain-container">
            <div className="blockchain-grid">
                {/* 🔷 Real-Time Blockchain Data */}
                <Card className="blockchain-card">
                    <Card.Header className="blockchain-header">
                        <h5>Every 10 Second Summary</h5>
                        <Button className="btn-refresh" onClick={() => window.location.reload()}>
                            <FaSyncAlt /> Refresh
                        </Button>
                    </Card.Header>
                    <Card.Body>
                        {blockchainData.length === 0 ? (
                            <p>No data available yet.</p>
                        ) : (
                            blockchainData.map((block, index) => (
                                <Card key={index} className="blockchain-item">
                                    <Card.Body>
                                        <p><strong>Timestamp:</strong> {block.timestamp}</p>
                                        <p><strong>Total Energy Consumed:</strong> {block.energyKWh} kWh</p>
                                        <p><strong>Total Bill:</strong> {block.billTaka} Taka</p>
                                        <p><strong>Transaction ID:</strong> {block.transactionId}</p>
                                        <p><strong>Previous Block Hash:</strong> {block.previousHash}</p>
                                        <p><strong>New Block Hash:</strong> {block.newHash}</p>
                                    </Card.Body>
                                </Card>
                            ))
                        )}
                    </Card.Body>
                </Card>

                {/* 🔶 Monthly Summary */}
                <Card className="blockchain-card">
                    <Card.Header className="blockchain-header">
                        <h5>Monthly Summary</h5>
                    </Card.Header>
                    <Card.Body>
                        <p><strong>Total Energy Consumed (kWh):</strong> {monthlyData.totalEnergy}</p>
                        <p><strong>Total Bill (Taka):</strong> {monthlyData.totalBill}</p>
                        <p><strong>Transaction ID:</strong> N/A</p>
                        <p><strong>Previous Block Hash:</strong> N/A</p>
                        <p><strong>New Block Hash:</strong> N/A</p>
                    </Card.Body>
                </Card>
            </div>
        </Container>
    );
};

export default BlockchainData;
