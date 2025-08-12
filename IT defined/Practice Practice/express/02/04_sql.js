// just sql connectiuons:

const mysql = require("mysql2")

const connection = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password:'root',
    database:'practice'
})


let query = "Select * from students"


connection.execute(query, (err,result,fields)=>{
    if(err){
        console.log("erroe executing query", err);
    }

    console.log("resuls:", result);
    console.log("fields:", fields);
    
    
})


