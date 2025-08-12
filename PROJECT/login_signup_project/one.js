const express = require("express")

const app = express()

// app.use((req,res,next)=>{
//     console.log("middleware 1");
//     next();
    
// })

// app.use((req,res,next)=>{
//     console.log("middleware 2");
//     // next();
    
// })

// app.get('/',(req,res)=> {
//     res.send("welcome to server")
//     console.log("main server");
    
// })


let middleware2 = (req, res, next) => {
    console.log("middleware2");
    next()
    
}
app.use(middleware2)




// Router 
app.get('/', (req, res ,next) => {

    console.log("main app  executing handler!!!");

    res.send("helolo from express ")
    next()  // to call next middleware
})

app.listen(3000 ,()=>{console.log("server is running at http://localhost:3000")})