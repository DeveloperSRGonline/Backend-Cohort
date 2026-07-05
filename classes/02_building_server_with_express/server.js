const http = require('http') // http module required

const server = http.createServer((req, res) => { // server created
    res.end('Hello World from server')
    console.log(req.url)
})

server.listen(3000, () => { // server listening
    console.log('Server running on port 3000')
})

// server : basically who servers the requests that's it.
// request : what the client sends to the server
// response : what the server sends back to the client