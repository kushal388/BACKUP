const express = require('express');
const helmet = require('helmet');

const app = express();

app.use(helmet()); // <-- This is like locking all your windows and doors

app.get('/', (req, res) => {
  res.send("Hello, you're safe here!");
});

app.listen(3000, () => {
  console.log('App running on port 3000');
});
