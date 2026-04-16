const express = require('express');
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createNote, getNotes,deleteNote , updateNote } = require('../controllers/noteController');   

router.post("/", authMiddleware, createNote);
router.get("/", authMiddleware, getNotes);
router.delete("/:id", authMiddleware, deleteNote);
router.put("/:id", authMiddleware, updateNote);

module.exports = router;
