const express = require("express")
const path = require("path")
const app = express()

// individual 
app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, "one.html"))
})


// to use all folder

app.use(express.static("public"))

app.listen(3000, ()=> {
    console.log("server is running at http://localhost:3000");
    
})