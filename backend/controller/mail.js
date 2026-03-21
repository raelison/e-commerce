const nodemailer = require('nodemailer')
require('dotenv').config()
const transporter = nodemailer.createTransport({
    service : 'gmail',
    auth : {
        user : process.env.MYEMAIL,
        pass : process.env.EMAILPASSWORD
    }
})
module.exports.sendEmail = (req,res) =>{
    const {to,subjext,text} = req.body
    const options = {
        from : process.env.MYEMAIL,
        to,
        subjext,
        text
    }
    transporter.sendMail(options, (error,info) =>{
        if(error){ 
            console.error(error);
        }
        else{
            res.status(200).json({message:'Email envoyé avec success !'})
        }
    })
}