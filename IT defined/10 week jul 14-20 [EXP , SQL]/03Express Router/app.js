const express = require("express")
let app = express()
let PORT = 3000


let customer = require('./customer')

let seller = require('./seller')

let admin = require('./admin')

let random = require('./random')

// add middlewares

app.use('/customer', customer)

app.use('/seller', seller)

app.use('/admin', admin )

app.use('/random', random)



app.listen(PORT, ()=> {
    console.log(`connected to sserver http://localhost:${PORT}`)})