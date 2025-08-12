const express = require('express');
const app = express();

// 1️⃣ Normal middleware
app.use(express.json());

// 2️⃣ Routes
app.get('/', (req, res) => {
  throw new Error('Sync error!');
});

app.get('/ok', (req, res) => {
  res.send('This works fine!');
});

// 3️⃣ Error-handling middleware LAST
app.use((err, req, res, next) => {
  console.error("Error caught by middleware:", err.message);
  res.status(500).send("Something went wrong: " + err.message);
});


app.listen(3000, () => console.log("server created at http://localhost:3000"));
