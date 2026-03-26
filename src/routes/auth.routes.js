const express = require('express')
const authController = require('../controllers/auth.controller')
const router = express.Router()


//post api for user registration
router.post('/register', authController.registerUser)

//post api for user login
router.post('/login', authController.loginUser)

module.exports = router;