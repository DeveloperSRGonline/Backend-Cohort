const express = require('express')

// express's app instance
const app = express()

// api
// /GET /home -> Welcome to home page
app.get("/home",(req,res) => {
    res.send("Welcome to home page")
})

// /GET /about -> Welcome to about page
app.get("/about",(req,res) => {
    res.send("Welcome to about page")
    console.log(req.ip)
})

// listen to request
app.listen(3000, () => {
    console.log('Server running on port 3000')
})


// request : object containing information about the incoming request
// response : object containing information about the outgoing response

// api : endpoint that allows clients to interact with the server (two application ko communicate karne ke liye)