const express = require("express")
const router = express.Router()


router.get('/login/:id', (req,res)=> {
    res.send("welcome to seller login page ::=>" + req.params.id)
})
router.get('/other', (req,res)=> {
    res.send("welcome to seller other page")
})


module.exports = router