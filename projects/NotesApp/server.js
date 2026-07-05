const express = require('express');


const app = express();
app.use(express.json());

const notes = [];

// create note
app.post("/notes",(req,res) => {
    // extract title and description from req body
    const {title, description} = req.body;
    
    const note = {
        title,
        description
    }

    notes.push(note)

    res.status(201).json({
        message:"Note created successfully"
    })  
});

// get all notes (read)
app.get('/notes',(req,res) => {
    res.json({
        message:"Notes retrieved successfully",
        notes
    })
})

app.delete("/notes/:index",(req,res) => {
    const index = req.params.index;

    delete notes[index];

    res.json({
        message:"Note deleted successfully",
        notes
    })
})

app.patch("/notes/:index",(req,res) => {
    const index = req.params.index;
    
    const {title, description} = req.body;
    
    notes[index].title = title;
    notes[index].description = description;
    
    res.json({
        message:"Note updated successfully",
        notes
    })
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});