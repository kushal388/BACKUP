const express = require("express")
const mysql = require("mysql2")

let app = express()

//to access body!!
app.use(express.json())

const connect = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'practice'

})



// get
app.get("/get_details" ,(req,res) => {

    let query = 'select * from students'
    connect.execute( query , (err, result, fields) => {

        if(err){
            res.status(500).send(err.message);
   
        }

        res.json({message : "data fetch results ", Result : result })


    })
})

// app individual 
app.get("/get_details/:id", (req, res) => {

    let userid = req.params.id

    let query = 'select * from students where id = ?'

    connect.execute(query , [ userid], (err,result ,fields) => {
        if(err){
            res.status(500).send(err.message)
        }
        res.json({message:" your get details result", result : result })
    })
})

// post 

app.post("/add_details" ,(req, res) => {

    let {name , email,password, age} = req.body
    let query = 'insert into students  (name  , email , password , age) values( ?, ?,?, ?)'
    connect.execute(query ,[name , email ,password, age], (err, result , fields) => {
        if(err){
            res.status(500).send(err.message)
        }
        res.status(200).json({message:"user added to students table!" , added_user : result})

    })
})


// post shwo table   result
/*
app.post("/add_details" ,(req, res) => {

    let{name , email , password , age} = req.body
    let query = 'insert into students (name,email,password , age) values (?,?,?,?)'

    connect.execute(query , [name , email , password , age],(err, result , fields)=>{
        if(err){
            res.status(500).send(err.message)
        }

        let insertid= result.insertId

        let fetch ="select * from students where id =?"
        connect.execute(fetch,[insertid], (err2,result)=> {
            if(err2){
                res.status(500).send(err2.message)
            }
            res.status(200).json({message:"user addeed successfuly!!", added_user : result[0]})
        })
    })
})
*/


// put

app.put("/update_details/:id", (req, res) => {

    let userid = req.params.id
    let {name} = req.body 
    let query = "update students set name = ? where id = ?"

    connect.execute(query , [name , userid],(err,result,fields) => {
        if(err){
            res.status(500).send(err.message)
        }
        res.status(200).json({message:"user updated", result_details : result})
    })

})
 

// put to show the result at end
/*
app.put("/update_details/:id", (req, res) => {
    const userid = req.params.id;
    const { name } = req.body;

    const updateQuery = "UPDATE students SET name = ? WHERE id = ?";
    connect.execute(updateQuery, [name, userid], (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }


        //  Fetch the updated row now
        const fetchQuery = "SELECT * FROM students WHERE id = ?";
        connect.execute(fetchQuery, [userid], (err2, rows) => {
            if (err2) {
                return res.status(500).send(err2.message);
            }

            res.status(200).json({
                message: "User updated successfully!",
                updated_user: rows[0]
            });
        });
    });
});

*/


//put by name
/*
app.put("/update_details", (req, res) => {

    // let userid = req.params.id
    let {name,email} = req.body 
    let query = "update students set email = ? where name = ?"

    connect.execute(query , [ email ,name ],(err,result,fields) => {
        if(err){
            res.status(500).send(err.message)
        }
        res.status(200).json({message:"user updated", result_details : result})
    })

})
*/




// delete 

app.delete("/delete_details" , (req, res) => {

    let {name} = req.body
    let query = 'delete from students where name = ?'

    connect.execute(query , [name] , (err, result, fields) => {
        if(err){
            res.status(500).send(err.message)
        }
        res.status(200).json({message : "user deleted" , results : result})
    })

})






app.listen(3000 ,()=> {
    console.log("server created at http://localhost:3000");
    
})