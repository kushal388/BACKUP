const express = require("express")

const app = express()


app.use(express.json())// to read json body from post
 

let data = [ 
    {id:1, name : "Kushal", email :"kushal@gmail.com" },
    {id:2 , name : "Raki" , email : "raki@gmail.com" }
]


//get 
app.get("/users" ,(req,res) => {
    res.send(data)
})


// get individual user 
app.get("/users/:id", (req,res) => {

    let userID = parseInt(req.params.id)
    let user = data.find(u =>  u.id === userID)

    if(!user) res.status(400).json({message:"data not found"})

    res.json(user)
})


//post
/*
app.post('/users', (req,res)=>{

    const new_user = {
        id:data.length+1,
        name:req.body.name,
        email:req.body.email
    }

    data.push(new_user)

    res.status(201).json({message:"new user added" , added_user: new_user })
})
    */

// post 
/*
app.post("/users" ,(req,res) => {
    
    const new_user = {...req.body}
    data.push(new_user)

    res.status(201).json({message:"new user added" , added_user: new_user })
})
*/

//post 
app.post("/users", (req,res)=> {
    const new_user ={  id:data.length + 1,...req.body }
    
    data.push(new_user)

    res.status(201).json({message:"new user addedd ", added_user: new_user })
})

//put
app.put("/users/:id",(req,res) => {
    let user_id = parseInt(req.params.id)

    let user = data.find( data => data.id === user_id)

 if (!user) {
    return res.status(404).json({ error: "user not exist!" });
  }

   user.name = req.body.name 
    user.email = req.body.email

//   if (req.body.name !== undefined)  user.name  = req.body.name;
//   if (req.body.email !== undefined) user.email = req.body.email;

    res.json({"mesSAGE" : "USER updated", updated_user : user})
})


app.listen(3000 , () => {

    console.log("server is running at http:localhost:3000");
    
})


