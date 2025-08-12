const { log } = require("console")
const express = require("express")
const app = express()
let path = require("path")


//noraml get
/*
app.get("/", (req,res)=>{
    res.send("this is express!!!")
})
*/

// route paramtere
/*
app.get("/profile/:id", (req,res)=>{
    let userid = req.params.id;
     res.send(`hello your are userid  is : ${userid}`)
   
})
*/

/*
app.get("/profile/:name", (req,res)=>{
    let username = req.params.name;
     res.send(`hello your are username  is : ${username}`)
   
})
*/

// individual file
/*
app.get("/" , (req, res) => {
    res.sendFile(path.join(__dirname , "one.html"))
})
*/

// whole Public folder
/* 
app.use(express.static("public"));
*/


//middleware 1
/*
app.use((req,res,next)=>{
    console.log("middlwware 1");
    next()
    
})


app.use((req,res,next)=>{
    console.log("middlwware 2");
    next()
    
})


app.get("/" , (req,res,next) => {
    res.send("this is to check middleware")
    next()
})

app.use((req,res,next)=>{
    console.log("middleware 3")
})
*/
 

//middleware 2
/*

app.use((req, res, next) => {
  console.log(`[LOG] ${req.method} request to ${req.url}`);
  next();
});

// Serve static files from 'public' folder
app.use(express.static('public'));

// Middleware for /api routes
app.use('/api', (req, res, next) => {
    // res.json({ message: 'Hello from middlewareI!' }); // no pint to send res once sent then anothe wont go
  console.log('API middleware triggered');
  next();
});

// Route under /api
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from API!' });
});

*/



app.listen(3000 ,()=> {
    console.log("server is running at http://localhost:3000");
    
})
    

