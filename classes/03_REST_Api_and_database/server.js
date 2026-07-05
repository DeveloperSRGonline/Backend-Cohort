const express = require('express')

const app = express()
app.use(express.json())// server cannot read req.body directly need middleware for it

// /notes => title,description -> frontend se for now (postman)

const notes = []; // empty array to store notes

app.get("/notes", (req, res) => {
    const { title, description } = req.body;
    notes.push({ title, description });
    res.json({ notes, message: "Note added successfully" });
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})

// rest api guidlines:
// methods:
// GET - retrieve data (read)
// POST - create data (create)
// PUT - update data (update)
// DELETE - delete data (delete)