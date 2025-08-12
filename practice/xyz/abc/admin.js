const express = require("express")

const router = express.Router();





router.get('/home',(req,res)=> {
    res.send("welcome to admin home page");
    
});

router.get('/login/:id',(req,res)=> {
    let id = req.params.id
   res.send("welcome to admin login page and is :" + id);
    
})
router.get('/other',(req,res)=> {
    res.send("welcome to admin other page");
    
})


router.get("/", (req, res) => {
  res.send("Admin Home");
});

module.exports = router;
