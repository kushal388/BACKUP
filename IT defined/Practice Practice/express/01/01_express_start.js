const express = require("express")
const app = express()

// app.get('/', (req,res)=> {
//     res.send("This is express!!!")
// })

// app.get("/user", (req,res)=>{
//     res.send("this is user page")
// })

// app.get('/:user', (req,res)=>{
//     let userid = req.params.user
//     res.send(`this is user page userId: ${userid} `)
// })

// app.get('/:user/:company', (req,res)=>{
//     res.send(`i am ${req.params.user} and i am working in ${req.params.company}`)
// })

// app.get('/:userId?', (req, res) => {
//   res.send(`<h2>Your userID: ${req.params.userId} !!!</h2>`);
// });

// app.get('/:user/:userID?' ,(req,res)=>{
//     res.send(`i am ${req.params.user} and my id is ${req.params.userID}`)
// })

app.get('/:user/:userID?' ,(req,res)=>{
    let user_id = req.params.userID
    if(!user_id){
        user_id = "Guest"
    }
    res.send(`i am ${req.params.user} and my id is ${user_id}`)
})

app.listen(3000, ()=>{ console.log("surver running at http://localhost:3000");
})