const express = require("express")
const router = express.Router()

router.get("/home",(req,res)=> res.send("welcome to random home page"))

router.get("/about",(req,res)=> res.send("welcome to random about page"))
router.get("/profile",(req,res)=> res.send("welcome to random profile page"))

module.exports = router