const express = require('express');
const app = express();

app.use(express.json())

async function  handleUser(req,res,) {
    const {name,age} = req.body

    if(!name && !age){
        return res.send("all fields are mandotory")
    }
    
    return res.json(req.body)
}

app.get("/", (req,res)=>{
    res.send("welcome to server")
})

app.post("/users",handleUser)

app.listen(3000, ()=> {console.log("server running at http://localhost:3000")})