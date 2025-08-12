const express = require('express');
const router = express.Router();

// Middleware only for admin
router.use((req, res, next) => {
  console.log('Admin middleware before check');
  next();
});

router.get('/dashboard', (req, res,next) => {
  res.send('Admin Dashboard');
  next()
});


router.use((req, res, next) => {
  console.log('Admin middleware after check');
  next();
});


module.exports = router;
