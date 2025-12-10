// Add this at the top of server.js
require('dotenv').config();

// Update CORS to allow all for testing
app.use(cors({
  origin: '*',  // Allow all origins for now
  credentials: true
}));

// Update the listen line
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 URL: https://movie-backend.up.railway.app`);
});

//org code
// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();

// const movieRoutes = require('./routes/movieRoutes');

// const app = express();
// const PORT = process.env.PORT || 5000;

// // CORS Configuration - Allow your specific IP
// app.use(cors({
//   origin: [
//     'http://localhost:19006',      // Expo web
//     'http://localhost:8081',       // React Native debugger  
//     'http://localhost:19000',      // Expo dev server
//     'http://10.0.2.2:19006',       // Android emulator
//     'http://10.0.2.2:19000',       // Android emulator alt
//     'http://10.0.2.2:5000',        // Direct from emulator
//     'http://localhost:5000',       // Direct locally
//     'http://192.168.1.6:19000',    // Your IP for Expo
//     'http://192.168.1.6:19006',    // Your IP for web
//     'http://192.168.1.6:5000'      // Your IP direct
//   ],
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization']
// }));

// // Middleware
// app.use(express.json());

// // Health check
// app.get('/health', (req, res) => {
//   res.json({ 
//     status: 'OK', 
//     message: 'Server is running',
//     ip: '192.168.1.6',
//     timestamp: new Date().toISOString()
//   });
// });

// // API routes
// app.use('/api', movieRoutes);

// // Error handling
// app.use((err, req, res, next) => {
//   console.error('Server Error:', err.message);
//   res.status(500).json({
//     success: false,
//     message: 'Internal server error'
//   });
// });

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Endpoint ${req.originalUrl} not found`
//   });
// });

// // Start server
// app.listen(PORT, '0.0.0.0', () => {  // Listen on all network interfaces
//   console.log('✅ ===== BACKEND SERVER STARTED =====');
//   console.log(`📡 Local:    http://localhost:${PORT}`);
//   console.log(`📡 Network:  http://192.168.1.6:${PORT}`);
//   console.log(`📡 Emulator: http://10.0.2.2:${PORT}`);
//   console.log('🔗 Endpoints:');
//   console.log(`   - Health:  http://localhost:${PORT}/health`);
//   console.log(`   - Movies:  http://localhost:${PORT}/api/movies`);
//   console.log(`   - Movie 1: http://localhost:${PORT}/api/movies/1`);
//   console.log('====================================');
// });
