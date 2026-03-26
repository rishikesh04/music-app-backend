const express = require('express')
const musicControllers = require('../controllers/music.controller')
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
})

const router = express.Router();

router.post('/upload', upload.single("music"),musicControllers.createMusic)

module.exports = router