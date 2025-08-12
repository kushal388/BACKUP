// first demo
// let register = (req, res) => { res.send("this is register page")} 
// let profile = (req, res) => { res.send("this is profile page")} 
// let login = (req, res) => { res.send("this is LOgin page")} 


let User = require('../model/user')

// register
let register = async (req, res) => { 
    
    // let email = req.body.email
    // let name  = req.body.name
    // let password  = req.body.password

    let {email,name,password} = req.body // destrctruing
    let user = new User ({email, name, password})  // imported and using schema from model
    await user.save()

  
    res.send({
            message: "This is registration!!! page",
             user: user
        })

    } 


// profile
let profile = async (req, res) => { 

    
    const user = await User.find({"email" : req.body.email})
    
    res.status(200).send(user)

} 


//login
let login = async (req, res) => { 

     let {inp_email,inp_password} = req.body 
    let user = await User.findOne({email : inp_email , password: inp_password})
    
    console.log(user);
    

    if(!user){
        res.status(400).send("user Not found!!")
    }
    else{
        res.status(200).json(user)
    }  

    // res.send("ok")
} 



module.exports = {
    login,
    profile,
    register
}