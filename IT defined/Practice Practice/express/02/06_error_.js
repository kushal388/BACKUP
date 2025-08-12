const express = require("express");
const app = express();

// ===== Middleware: Error handler =====
app.use((err, req, res, next) => {
  console.error("Error caught by middleware:", err.message);
  res.status(500).send("Something went wrong: " + err.message);
});

// ===== Route 1: Synchronous Error =====
app.get("/sync-error", (req, res) => {
  // Express will catch this automatically
  throw new Error("Synchronous route error!");
});

// ===== Route 2: Asynchronous Error (wrong way) =====
app.get("/async-error-bad", (req, res) => {
  setTimeout(() => {
    // This will NOT be caught by Express automatically
    throw new Error("Async route error (NOT caught)!");
  }, 1000);
});

// ===== Route 3: Asynchronous Error (correct way) =====
app.get("/async-error-good", (req, res, next) => {
  setTimeout(() => {
    // Manually pass error to Express
    next(new Error("Async route error (caught correctly)!"));
  }, 1000);
});

// ===== Route 4: Async/Await Error (correct way) =====
app.get("/async-await-error", async (req, res, next) => {
  try {
    await new Promise((resolve, reject) =>
      setTimeout(() => reject(new Error("Async/Await error!")), 1000)
    );
    res.send("You won't see this");
  } catch (err) {
    next(err); // Pass to error handler
  }
});

app.listen(3000, () => console.log("server created at http://localhost:3000"));
