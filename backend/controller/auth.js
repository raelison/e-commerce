const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

module.exports.generateToken = (user) =>{
    return jwt.sign({user},process.env.SECRET_KEY,{expiresIn : process.env.TOKEN_EXP})
}

module.exports.hashPassword = async (password) =>{
    try {
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
        return hashedPassword
    } catch (error) {
        throw error
    }
}

module.exports.comparePassword = async (password,hashedPassword) =>{
    try {
        const isMatch = await bcrypt.compare(password,hashedPassword)
        console.log('password : '+password+' hashedpassword : '+hashedPassword)
        return isMatch
    } catch (error) {
        throw error
    }
}
const extractBearer = (authorization) => {
    if(typeof authorization !== 'string'){
        return false
    }

    const matches = authorization.match(/(bearer)\s+(\S+)/i)

    return matches && matches[2]
}

/** Verification de token */

module.exports.checkTokenMiddleware = (req, res, next) => {
    const token = req.headers.authorization && extractBearer(req.headers.authorization)
    if(!token){
        return res.status(401).json({ message: 'Pas de token'})
    }
    jwt.verify(token, process.env.SECRET_KEY, (err, decodedToken) => {
        if(err){
            return res.status(401).json({message: 'Bad token'})
        }
        next()
    })
}
