//we dont need states now so theres no need for a map. We will simply use jwt and make payloads directly
// const sessionIdUserToMap = new Map();

const jwt = require('jsonwebtoken');
const secret = 'Ankush$123$'
const setUser = function(user) {
    return jwt.sign({
        _id:user._id,
        email:user.email,

    }, secret)
}

const getUser = function(token) {

    if(!token) return null;
    try{ 
        jwt.verify(token, secret);
    }catch(err){
        return null;
    }   
    //return sessionIdUserToMap.get(sessionId);
}

module.exports = {
    setUser,
    getUser
}