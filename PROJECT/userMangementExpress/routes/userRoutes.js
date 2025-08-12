const express = require("express")
const router = express.Router()


const {login, register , profile } = require("../controllers/userController")

// moved to controllers -> userController.js
// let profile = (req, res) => { res.send("this is profile page")} 
// let register = (req, res) => { res.send("this is register page")} 
// let login = (req, res) => { res.send("this is login page")} 


//  this are get request
// router.get("/register", register)
// router.get("/login", login)
// router.get("/profile", profile)



router.post("/register", register)
router.get("/login", login)
router.get("/profile", profile)


module.exports = router;


