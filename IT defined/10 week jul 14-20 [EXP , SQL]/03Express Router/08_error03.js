const express = require('express');
const app = express();

//sync
app.get('/sync', (req, res) => {
  throw new Error('Sync error');
});

//async
app.get('/async', (req, res, next) => {
  setTimeout(() => {
    next(new Error('Async error'));
  }, 100);
});

app.get('/await-error', async (req, res, next) => {
  try {
    const data = await Promise.reject(new Error('Failed!'));
    res.send(data);
  } catch (err) {
    next(err); // Pass to error-handling middleware
  }
});


app.use((err, req, res, next) => {
  console.error("Error caught by middleware:", err.message);
  res.status(500).send("Something went wrong: " + err.message);
});
app.listen(3000, () => console.log("server created at http://localhost:3000"));