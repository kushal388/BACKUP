// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const User = require('./models/User');

// Create Express app
const app = express();

// Middleware to parse form data
// when we login name=Kushal&email=kushal%40gmail.com from this it check req
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static HTML files
app.use(express.static(path.join(__dirname, 'public')));



// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/loginSignupDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB connection error:", err));

// POST route to handle signup form
app.post('/signup', async (req, res) => {
    const { name, age, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.send("User with this email already exists.");
    }

    // Create new user
    const user = new User({ name, age, email, password });
    await user.save();

    res.send("Signup successful!");
});

// POST route to handle login form
/*
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Find user by email and password
    const user = await User.findOne({ email, password });

    if (!user) {
        return res.send("Invalid credentials.");
    }

    res.send("Login successful!");
});
*/

app.get("/about", (req,res)=> {
    res.send("something something!!")
})

app.post('/login', async (req, res) => {
    const { email, password, } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.send("Invalid credentials.");
    }

    const now = new Date();

    // Check if user is blocked
    if (user.blockUntil && user.blockUntil > now) {
        const waitTime = Math.ceil((user.blockUntil - now) / (1000 * 60)); // in minutes
        return res.send(`Account is temporarily blocked. Try again in ${waitTime} minutes.`);
    }

    // Validate password
    if (user.password !== password) {
        user.loginAttempts += 1;

        // Block after 3 failed attempts
        if (user.loginAttempts >= 3) {
            user.blockUntil = new Date(Date.now() + 60 * 60 * 1000); // Block for 1 hour
            user.loginAttempts = 0; // reset attempts after blocking
            await user.save();
            return res.send("Too many failed attempts. You are blocked for 1 hour.");
        }

        await user.save();
        return res.send(`Invalid credentials. Attempt ${user.loginAttempts}/3`);
    }

    // On successful login
    user.loginAttempts = 0;
    user.blockUntil = null;
    await user.save();

    return res.send(`Login successful! welecome ${user.name}`);
});


// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
