const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const User = require('./models/User');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/loginSignupDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// EJS setup for rendering welcome page
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Redirect root to login
app.get('/', (req, res) => {
    res.redirect('/login');
});

// Serve clean login and signup routes
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

// Signup logic
app.post('/signup', async (req, res) => {
    const { name, age, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.send("⚠️ User with this email already exists.");
    }

    const user = new User({ name, age, email, password });
    await user.save();
    // res.send("✅ Signup successful!");
    res.send(`
                    <h3>✅ Signup successful!</h3>
                    <a href="/login"><button>Now Login </button></a>
                `)
});

// Login logic with blocking
app.post('/login', async (req, res) => {
    
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return  res.send(`
                    <h3>❌ Invalid credentials .</h3>
                    <a href="/login"><button> Login again </button></a>
                `)

    const now = new Date();

    if (user.blockUntil && user.blockUntil > now) {
        const waitTime = Math.ceil((user.blockUntil - now) / (1000 * 60));
        return res.send(`🚫 Account is blocked. Try again in ${waitTime} minutes.`);
    }

    if (user.password !== password) {
        user.loginAttempts += 1;
        if (user.loginAttempts >= 3) {
            user.blockUntil = new Date(Date.now() + 60 * 60 * 1000);
            user.loginAttempts = 0;
            await user.save();
            return res.send("🚫 Too many failed attempts. Blocked for 1 hour.");
        }

        await user.save();
        return  res.send(`
                    <h3>❌ Invalid credentials. Attempt ${user.loginAttempts}/3</h3>
                    <a href="/login"><button>Try Again</button></a>
                `)
    }

    user.loginAttempts = 0;
    user.blockUntil = null;
    await user.save();

    res.render('welcome', { name: user.name });
});

// Start server
app.listen(3000, () => {
    console.log('🚀 Server running at http://localhost:3000');
});
