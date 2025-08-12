const express = require("express")
const app = express()
let PORT = 3000

const  user1 = require("./04_router")

app.use('/user1', user1)

app.listen(PORT, ()=> {
    console.log(`connected to sserver http://localhost:${PORT}`)})