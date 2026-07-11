const jwt = require('jsonwebtoken');

async function verifyJWT(req, res, next) {
    const token = req.headers['authorization']?.split(' ')[1] || req.cookies.accessToken;
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        if(error.name === 'TokenExpiredError'){
            return res.status(401).json({ message: 'Token expired' });
        }
        console.error(error);
        res.status(403).json({ message: 'Invalid token' });
    }
}
module.exports = { verifyJWT };