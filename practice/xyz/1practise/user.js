const express = require('express');
const router = express.Router();

router.get('/login', (req, res) => {
  res.send('User Login');
});

router.get('/signup', (req, res) => {
  res.send('User Signup');
});

router.get("/",(req,res)=> {
  res.send("redirected to user page")
})

module.exports = router;
