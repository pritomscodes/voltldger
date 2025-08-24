import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Line, Bar } from 'react-chartjs-2';
import io from 'socket.io-client';
import './Dashboard.css';


// Import Chart.js components
import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 PointElement,
 LineElement,
 BarElement,
 Title,
 Tooltip,
 Legend,
} from 'chart.js';


// Register Chart.js components
ChartJS.register(
 CategoryScale,
 LinearScale,
 PointElement,
 LineElement,
 BarElement,
 Title,
 Tooltip,
 Legend
);


// Initialize Socket.io client (ensure the server is running)
const socket = io('http://192.168.43.44:3000'); // Backend server IP address


const Dashboard = () => {
 // State for real-time metrics (voltage, current, power, energy, and real-time bill)
 const [metrics, setMetrics] = useState({
   voltage: 0,
   current: 0,
   power: 0,
   energy: 0,
   unit: 0, // Unit (1 unit = 1000 kWh)
   realTimeBill: 0, // Real-time bill calculated
 });


 // Monthly Units and Bill should always be 0 as per your request
 const [billing, setBilling] = useState({
   monthlyUnits: 0,
   monthlyBill: 0,
 });


 // Chart data states for real-time metrics and billing chart
 const [chartData, setChartData] = useState({
   labels: [], // Timestamps for x-axis
   voltage: [],
   current: [],
   power: [],
   energy: [],
   billing: [], // For real-time bill updates on the bar chart
 });


 // Refs for charts (optional if you want direct access)
 const lineChartRef = useRef(null);
 const barChartRef = useRef(null);


 useEffect(() => {
   // Listen for real-time data from the server
   socket.on('realTimeData', (data) => {
     // Check for data validity
     if (data) {
       // Calculate real-time bill (1 unit = 5.5 Taka and 1 unit = 1000 kWh)
       const realTimeBill = (data.energy / 1000) * 5.5; // energy in kWh
       const unit = data.energy / 1000; // 1 unit = 1000 kWh


       setMetrics({
         voltage: data.voltage || 0,
         current: data.current || 0,
         power: data.power || 0,
         energy: data.energy || 0,
         unit: unit || 0, // Units (1 unit = 1000 kWh)
         realTimeBill: realTimeBill || 0,
       });


       // Set monthly units and monthly bill as 0
       setBilling({
         monthlyUnits: 0,
         monthlyBill: 0,
       });


       const currentTime = new Date().toLocaleTimeString();
       setChartData((prev) => ({
         ...prev,
         labels: [...prev.labels.slice(-9), currentTime], // Keep the last 10 timestamps
         voltage: [...prev.voltage.slice(-9), data.voltage],
         current: [...prev.current.slice(-9), data.current],
         power: [...prev.power.slice(-9), data.power],
         energy: [...prev.energy.slice(-9), data.energy],
         billing: [...prev.billing.slice(-9), realTimeBill],
       }));
     }
   });


   // Cleanup event listeners on unmount
   return () => {
     socket.off('realTimeData');
   };
 }, []);


 // Prepare line chart for main metrics (Voltage, Current, Power, Energy)
 const metricsChart = {
   labels: chartData.labels,
   datasets: [
     {
       label: 'Voltage (V)',
       data: chartData.voltage,
       borderColor: 'rgba(75,192,192,1)',
       backgroundColor: 'rgba(75,192,192,0.2)',
       fill: true,
       tension: 0.4,
     },
     {
       label: 'Current (A)',
       data: chartData.current,
       borderColor: 'rgba(255,99,132,1)',
       backgroundColor: 'rgba(255,99,132,0.2)',
       fill: true,
       tension: 0.4,
     },
     {
       label: 'Power (kWh)',
       data: chartData.power,
       borderColor: 'rgba(54,162,235,1)',
       backgroundColor: 'rgba(54,162,235,0.2)',
       fill: true,
       tension: 0.4,
     },
     {
       label: 'Energy (J)',
       data: chartData.energy,
       borderColor: 'rgba(255,206,86,1)',
       backgroundColor: 'rgba(255,206,86,0.2)',
       fill: true,
       tension: 0.4,
     },
   ],
 };


 // Prepare bar chart for real-time billing updates
 const billingChart = {
   labels: chartData.labels,
   datasets: [
     {
       label: 'Real-Time Bill (Taka)',
       data: chartData.billing,
       backgroundColor: 'rgba(153,102,255,0.6)',
       borderColor: 'rgba(153,102,255,1)',
       borderWidth: 1,
     },
   ],
 };


 // Common chart options
 const options = {
   responsive: true,
   maintainAspectRatio: false,
   plugins: {
     legend: {
       position: 'top',
       labels: {
         font: {
           size: 12,
         },
       },
     },
     tooltip: {
       mode: 'index',
       intersect: false,
     },
   },
   interaction: {
     mode: 'nearest',
     axis: 'x',
     intersect: false,
   },
   scales: {
     x: {
       type: 'category',
       ticks: {
         maxTicksLimit: 10,
       },
     },
     y: {
       beginAtZero: true,
     },
   },
 };


 return (
   <Container fluid className="dashboard-container">
     <h2 className="mb-4 text-center">Electricity Monitoring Dashboard</h2>
     <Row className="mt-4">
       {/* Real-Time Metrics Cards */}
       <Col md={3} sm={6} className="mb-4">
         <Card className="metric-card shadow-sm">
           <Card.Body>
             <Card.Title>Voltage (V)</Card.Title>
             <Card.Text className="metric-value">{metrics.voltage} V</Card.Text>
           </Card.Body>
         </Card>
       </Col>
       <Col md={3} sm={6} className="mb-4">
         <Card className="metric-card shadow-sm">
           <Card.Body>
             <Card.Title>Current (A)</Card.Title>
             <Card.Text className="metric-value">{metrics.current} A</Card.Text>
           </Card.Body>
         </Card>
       </Col>
       <Col md={3} sm={6} className="mb-4">
         <Card className="metric-card shadow-sm">
           <Card.Body>
             <Card.Title>Power (kWh)</Card.Title>
             <Card.Text className="metric-value">{metrics.power} kWh</Card.Text>
           </Card.Body>
         </Card>
       </Col>
       <Col md={3} sm={6} className="mb-4">
         <Card className="metric-card shadow-sm">
           <Card.Body>
             <Card.Title>Energy (J)</Card.Title>
             <Card.Text className="metric-value">{metrics.energy} J</Card.Text>
           </Card.Body>
         </Card>
       </Col>


       {/* Real-Time Unit and Bill */}
       <Col md={3} sm={6} className="mb-4">
         <Card className="metric-card shadow-sm">
           <Card.Body>
             <Card.Title>Real-Time Units</Card.Title>
             <Card.Text className="metric-value">{metrics.unit} Units</Card.Text>
           </Card.Body>
         </Card>
       </Col>
       <Col md={3} sm={6} className="mb-4">
         <Card className="metric-card shadow-sm">
           <Card.Body>
             <Card.Title>Real-Time Bill</Card.Title>
             <Card.Text className="metric-value">{metrics.realTimeBill} Taka</Card.Text>
           </Card.Body>
         </Card>
       </Col>
     </Row>


     <Row>
       {/* Monthly Units and Bill (Always 0) */}
       <Col md={6} sm={12} className="mb-4">
         <Card className="billing-card shadow-sm">
           <Card.Body>
             <Card.Title>Monthly Units</Card.Title>
             <Card.Text className="billing-value">{billing.monthlyUnits} Units</Card.Text>
           </Card.Body>
         </Card>
       </Col>
       <Col md={6} sm={12} className="mb-4">
         <Card className="billing-card shadow-sm">
           <Card.Body>
             <Card.Title>Monthly Bill</Card.Title>
             <Card.Text className="billing-value">{billing.monthlyBill} Taka</Card.Text>
           </Card.Body>
         </Card>
       </Col>
     </Row>


     <Row>
       {/* Graphs */}
       <Col md={6} sm={12} className="mb-4">
         <Card className="graph-card shadow-sm">
           <Card.Body>
             <Card.Title>Real-Time Metrics</Card.Title>
             <div className="chart-container">
               <Line data={metricsChart} options={options} ref={lineChartRef} />
             </div>
           </Card.Body>
         </Card>
       </Col>
       <Col md={6} sm={12} className="mb-4">
         <Card className="graph-card shadow-sm">
           <Card.Body>
             <Card.Title>Real-Time Billing Updates</Card.Title>
             <div className="chart-container">
               <Bar data={billingChart} options={options} ref={barChartRef} />
             </div>
           </Card.Body>
         </Card>
       </Col>
     </Row>
   </Container>
 );
};


export default Dashboard;





