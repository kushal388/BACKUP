const express = require("express")
const router = express.Router()


router.get("/home" ,(req,res) => res.send("welcome to home page"))
router.get("/about" ,(req,res) => res.send("welcome to about page"))


module.exports = router