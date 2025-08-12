const fs = require('fs');
const https = require('https');
const express = require('express');

// Load SSL certificate and key
const privateKey = fs.readFileSync('key.pem', 'utf8');
const certificate = fs.readFileSync('cert.pem', 'utf8');

const credentials = { key: privateKey, cert: certificate };

// Create Express app
const app = express();

// Define a route
app.get('/', (req, res) => {
  res.send('Hello from HTTPS server!');
});

// Create HTTPS server
const httpsServer = https.createServer(credentials, app);

// Start server
httpsServer.listen(443, () => {
  console.log('HTTPS Server running on https://localhost');
});
