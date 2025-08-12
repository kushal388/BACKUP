const express=require("express")
const mongo=require("mongoose")
const app=express();
app.use(express.json())


mongo.connect("mongodb://localhost:27017/user")
.then(()=>console.log("mongo connected"))
.catch((err)=>console.log(err))

const userschema= new mongo.Schema({

name:{
    type:String,
},

age:{
    type:Number,
},


email:{
    type:String,
},

password:{
    type:String,
}


})

const User=mongo.model("User",userschema);

app.get("/user/details", async(req,res)=>{
try{
    let user= await User.find()
    res.json(user);
}catch(err){
    res.status(404).json({message:"Unable to be fetch"})
}

})

// app.post("/user/details", async (req,res)=>{
// try{
//    const newUser=new User(req.body);
//    const savedUser=await newUser.save();

//    res.status(201).send(savedUser);
// }catch(err){
//     res.status(404).json({message:"failed to insert user"})
// }

// })

// app.post("/user/details", async (req,res)=>{
// try{
//      const newUser=req.body;
//      const savedUser=await User.insertOne(newUser);

//    res.status(201).send(savedUser);
// }catch(err){
//     res.status(404).json({message:"failed to insert user"})
// }

// })

app.post("/user/details", async (req,res)=>{
try{
     const newUser=req.body;
     const savedUser=await User.insertMany(newUser);

   res.status(201).send(savedUser);
}catch(err){
    res.status(404).json({message:"failed to insert user"})
}

})

//insert both single and many using isarray condition=======

// app.post("/user/details", async (req, res) => {
//   try {
//     const newUser = req.body;

//     let savedUser;

//     if (Array.isArray(newUser)) {
//       // Insert many users
//       savedUser = await User.insertMany(newUser);
//     } else {
//       // Insert one user
//       const user = new User(newUser);
//       savedUser = await user.save();
//     }

//     res.status(201).send(savedUser);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to insert user(s)", error: err.message });
//   }
// });

//deleting user based on name=====================================

// app.delete("/user/details",async(req,res)=>{

//     let {name}=req.body;
//     let user= User.deleteOne({name:name});
//     res.send("deleted user")
// })


// app.delete("/user/details/:id", async (req,res)=>{
// try{
//     let userid=req.params.id;
//     let user=await User.findByIdAndDelete(userid);

//    res.status(201).json({message:"user deleted",user:user});
// }catch(err){
//     res.status(404).json({message:"failed to delete user"})
// }

// })

// app.patch("/user/details/:id", async (req,res)=>{
// try{
//     let userid=req.params.id;
//     let{name,age,email,password}=req.body
//     let user=await User.updateOne({_id:userid},{name,age,email,password})

//    res.status(201).json({message:"user updated",user:user});
// }catch(err){
//     res.status(404).json({message:"failed to update user"})
// }

// })


app.patch("/user/details/:id", async (req,res)=>{
try{
    let userid=req.params.id;
    let values=req.body
    let user=await User.findByIdAndUpdate(userid,values,{new:true})

   res.status(201).json({message:"user updated",user:user});
}catch(err){
    res.status(404).json({message:"failed to update user"})
}

})


app.put("/user/details/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, age, email, password } = req.body;

    // First find the user
    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Replace all fields (full replace)
    existingUser.name = name;
    existingUser.age = age;
    existingUser.email = email;
    existingUser.password = password;

    // Save the fully replaced user
    const updatedUser = await existingUser.save();

    res.status(200).json({ message: "User fully replaced", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Failed to replace user", error: err.message });
  }
});
