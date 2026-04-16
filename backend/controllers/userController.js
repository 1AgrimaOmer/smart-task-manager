const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
//signup 

const signup = async(req,res) => {
    try{
        const {name,email,password} = req.body;
//hash password
const hashedPassword = await bcrypt.hash(password,10);

const user = await User.create({
    name,
    email,
    password: hashedPassword
})
res.json(user);
    }
    catch(error){
        res.status(500).json({error: error.message});

    }
    };
  
    //login  
    const login = async(req,res) =>{
        try{
            const { email,password} = req.body;

            const user = await User.findOne({email});
            if(!user){
                return res.status(400).json({message: "USer not found"})
            }
            //compare password
            const isMatch  = await bcrypt.compare(password,user.password);
            if(!isMatch){
                return res.status(400).json({message: "Invalid Credentials"});
            }
            //create token
            const token = jwt.sign(
                {id: user._id},
            process.env.SECRET_KEY,
            {expiresIn: "1h"}
            );
            res.json({token});
        }
        catch(error){
            res.status(500).jsom({error: error.message });

        }     
    };
  module.exports = {signup,login};

