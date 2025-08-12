const express = require("express")

const app = express();


const adminRoutes = require("./routes/admin");
const sellerRoutes = require("./routes/seller")

/*
app.get("/login", (req,res)=>{
    res.send("welcome to login page")
})

app.get("/login/:id", (req,res)=>{
    const id = req.params.id
    res.send(`welcome to login page your login id is ${id}`);
    
})
 */   

// dynamic routing => endpoint value can be changed 
/*
app.get('/login/:userId?', (req, res) => {
  let user = req.params.userId
  if(!user){
    user = "guest"
  }
  res.send(`<h2>Your userID: ${user} !!!</h2>`);
});
*/


//optional routing!!
/*
app.get("/login/:name?",(req,res) => {
    const userName = req.params.name || "Guest"
    //  if(!userName){
    //     userName = "guest"
    //   }
    res.send(`welcome to login you user name is ${userName} !!!!!`)
})
*/


// middleware 

app.use ((req,res,next) => {
    console.log("middleware 1");
    next();
    
}
)


let middleware2 = (req,res,next) => {
    console.log("middleware 2");
    next();
    
}
app.use(middleware2)

app.get("/", middleware2 , (req,res,next)=>{
    res.send("welcome to main page")
    console.log("main page rendered!");
    
    next();
})


app.use ((req,res,next) => {
    console.log("middleware 3");
 
    
})



// routes
// app.use("/admin", adminRoutes); // ✅ Correct usage
// app.use("/seller", sellerRoutes);

app.listen(3000, () => {
    console.log("server running at http://localhost:3000");
    
})



