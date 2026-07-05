// const catMe = require('cat-me');

// console.log(catMe());


// http - module
const http = require('http')
const server = http.createServer((req,res) => {
    res.end("Hello World from the server")
})

server.listen(3000,()=>{
    console.log('Server running on port 3000')
})