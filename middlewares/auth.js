const {getUser} = require('../service/auth');

async function restrictToLoggedinUserOnly(req,res,next){

    //seeting user using cookies and jwt tokens
    // const userUid = req.cookies?.uid;

    //using Authorization headers here 
    const userUid = req.headers["Authorization"];

    if(!userUid) return res.render("login", {error:"Please login first"})
    const token = userUid.split("Bearer ")[1];

    //below for jwt tokens
    // const user = await getUser(userUid);

    const user = getUser(token);
    req.user = user;
    next();
}

async function checkAuth(req,res,next){
    // const userUid = req.cookies?.uid;

    const userUid = req.headers["authorization"];

    
    // const user = await getUser(userUid);
    const token = userUid.split("Bearer ")[1];
    const user = getUser(token);
    req.user = user;
    next();
}

module.exports = {
    restrictToLoggedinUserOnly,
    checkAuth
}