const sessionIdUserToMap = new Map();

const setUser = function(user, sessionId) {
    sessionIdUserToMap.set(sessionId, user);
}

const getUser = function(sessionId) {
    return sessionIdUserToMap.get(sessionId);
}

module.exports = {
    setUser,
    getUser
}