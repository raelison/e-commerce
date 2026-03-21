const userModel = require('../model/userModel')
const multer = require('multer')
const path = require('path')
const {generateToken,hashPassword,comparePassword} = require('./auth') 
const { log } = require('console')
const storage = multer.diskStorage({
    destination : './uploads/',
    filename : (req,file,cb) => {
        cb(null,file.fieldname + '-' + Date.now() + path.extname(file.originalname))
    }
})
const upload = multer({storage : storage})

module.exports.getUser = (req,res) => {
    userModel.findAll()
    .then(user => res.send(user))
    .catch(err => console.log(err))
}

module.exports.insertUser = async (req,res) => {
    try {
        const {nom,mdp} = req.body
        const imgPath = req.file ? req.file.path : null
        const mdpHashed = await hashPassword(mdp)
        const nomHashed = await hashPassword(nom)
        const newUser = userModel.create({
            nom : nom,
            mdp : mdpHashed, 
            img : imgPath
        })
        const token = generateToken({nom})
        res.status(200).send({Token : token})
    } catch (error) {
        console.error(error)
        res.status(401).json({erreur : "Erreur lors de l'ajout "})
    }
}

module.exports.verifyUser = async (req,res) => {
    try {
        // const {id} = req.params
        const {nom,mdp} = req.body
        // const imgPath = req.file ? req.file.path : null
        // const mdpHashed = await hashPassword(mdp)
        // const user = userModel.findByPk(id)
        // const token = generateToken({nom})
        console.log('Nom : '+nom+', mdp : '+mdp)
        const user = await userModel.findOne({where : {nom}})
        if(user){
            const isMatch = await comparePassword(mdp,user.mdp)
            console.log(isMatch)
            if(isMatch){
                res.status(200).json({'Login Reussi' : "Ok c'est le meme"})
            }else{
                res.status(401).json({'Login Erreur'  : "Ce n'est pas le meme"})
            }
        }else{
            res.status(401).json({'Global erreur !':'Erreur'})
        }
        // res.status(200).json({Mdp : mdpHashed})
    } catch (error) {
        console.error(error)
    }
}

module.exports.updateUser = async (req,res) => {
    try {
        const {nom,mdp} = req.body
        const {id} = req.params
        const imgPath = req.file ? req.file.path : null
        const updatedUser = await userModel.findByPk(id)
        if(!updatedUser){
            res.status(404).json({message:'Erreur lors de la modification !'})
        }
        console.log("Id : ",id);
        console.log("Nom : ",mdp);
        console.log("Mot de passe : ",mdp);
        console.log("Image : ",imgPath);
        await updatedUser.update({
            nom : nom || updatedUser.nom,
            mdp : mdp || updatedUser.mdp,
            img : imgPath || updatedUser.img
        })
        res.status(200).json({message:'Modifié avec success !'})
    } catch (error) {
        console.error(error)
        res.status(404).json({message:'Erreur lors de la modification !'})
    }
}

module.exports.deleteUser = async (req,res) => {
    try {
        const {id} = req.params
        const deletedUser = await userModel.findByPk(id)
        if(!deletedUser){
            res.status(404).json({message:'Erreur lors de la suppression !',id : id})
        }
        await deletedUser.destroy()
        console.log(id)
        res.status(200).json({message:'Supprimé avec success !',id : id})
    } catch (error) {
        console.error(error)
        res.status(404).json({message:'Erreur lors de la suppression !',id : id})
    }
}