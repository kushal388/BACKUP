const express = require('express');
const app = express();

const userRoutes = require('./user');
const adminRoutes = require('./admin');

// Global middleware
app.use((req, res, next) => {
  console.log('Global log:', req.method, req.url);
  next();
});

// Mount routers
app.use('/user', userRoutes);
app.use('/admin', adminRoutes);

// App-level route
app.get('/', (req, res) => {
  res.send('Homepage');
});

app.listen(3000, () => console.log('Server running'));
