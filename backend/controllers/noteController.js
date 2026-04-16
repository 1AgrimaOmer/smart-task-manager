const Note = require('../models/Note'); 

// CREATE A NEW NOTE
const  createNote = async(req,res)=>{
   try{
     const {title, content} = req.body;

    const note = await  Note.create({
        title,
        content
    });



    res.json(note);

}
catch(error){
    res.status(500).json({error: error.message});
}
};

// GET ALL NOTES
const getNotes = async(req,res) =>{
    try{
        const notes = await Note.find().sort({createdAt: -1});   
        res.json(notes);
    }
    catch(error){
        res.status(500).json({error: error.message});
}
}
// DELETE A NOTE
const deleteNote = async(req,res) =>{
    try{
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);
        if(!note){
            return res.status(404).json({message: "Note not found"})
        }
        res.json({message: "Note deleted successfully"});
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
}
const updateNote = async(req,res)=>{
    try{
        const {id} = req.params;
        const {title, content} = req.body;
        const note =await Note.findByIdAndUpdate(
            id,
            {title, content},
            {new: true}

        );
        if(!note){
            return res.status(404).json({message: "Note not found"});   

        }
        res.json(note);

    }
    catch(error){
        res.status(500).json({error: error.message});
    }
}
module.exports = {createNote, getNotes, deleteNote, updateNote};