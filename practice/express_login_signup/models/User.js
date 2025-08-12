// // models/User.js
// const mongoose = require('mongoose');

// // Define user schema
// const userSchema = new mongoose.Schema({
//     name: String,
//     age: Number,
//     email: String,
//     password: String
// });

// // Export model
// module.exports = mongoose.model('User', userSchema);


//************************************* */


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: { type: String, unique: true },
    password: String,

    // New fields for login attempt tracking
    loginAttempts: { type: Number, default: 0 },
    blockUntil: { type: Date, default: null }
});

module.exports = mongoose.model('User', userSchema);
