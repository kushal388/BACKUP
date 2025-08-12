const express = require ('express')

const app = express()


app.use((req,res,next)=>{
    console.log("mid ware 1");
    next()
    
})

app.use((req,res,next)=>{
    console.log("mid ware 2");
    next()
    
})

app.get("/", (req,res,next)=>{
     res.send("helolo from express ")
    console.log("this is express!!");
    next()
})


app.use((req,res,next)=>{
    
    console.log("mid ware 3");
    next()
    
})

app.listen(3000 , () => console.log("connect to server at http://localhost:3000/"))