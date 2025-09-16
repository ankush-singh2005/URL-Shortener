const {v4:uuidv4} = require('uuid');
const User = require("../models/user");
const {setUser} = require('../service/auth');

async function handleUserSignup(req,res){
    const {name,email,password} = req.body;
    await User.create({
        name,
        email,
        password
    })

    return res.redirect("/");
}

async function handleUserLogin(req,res){
    const {email,password} = req.body;
    const user = await User.findOne({email, password});
    if(!user) return res.render('login',{
        error:"Invalid username or password"
    })
    

    // here we are using sessions and cookies for authentication but since it has aan extensive memory load on the server we are using jwt
    // const sessionId=uuidv4(); //making a unique id when the user is logged in successfully
    // setUser(sessionId, user);
    // res.cookie("uid",sessionId)


    const token = setUser(user);

    //using jwt tokens here
    // res.cookie("uid",token,{
    //     domain:"localhost",
    // });
    // return res.redirect("/");

    //using authorization header for authentication
    return res.json({token})
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}