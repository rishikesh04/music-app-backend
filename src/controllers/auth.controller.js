const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')//for token creation and verifying
const bcrypt = require ('bcryptjs')//for password hashing

async function registerUser(req, res){

    const {username, email, password, role="user"}= req.body

    const isUserAlreadyExists= await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message:"user already exits"
        })
    }

    const hash = await bcrypt.hash(password, 10)//password hashing
    const user =  await userModel.create({
        username,
        email, 
        password:hash,//hashed password will be stored in database
        role
    })

    const token = jwt.sign({
        id:user._id,
        role:user.role,
    },process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({
        message:"user registered succuessfully",
        user,
        token
    })
                                                                       
}


async function loginUser(req, res){
    
    const {username , email, password }=req.body;

    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message:"Invalid credentials"
        })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message:"Invalid credentials (wrong password)"
        })
    }
    
    const token = jwt.sign({
        id:user._id,    // for uniqueness 
        role:user.role // for role autherization

    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message:"User logged in successfully",
        user:{
            id:user._id,
            username : user.username,
            email: user.email,
            role: user.role,
        }
    })

}


module.exports= { registerUser , loginUser }