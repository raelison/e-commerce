const clientModel = require('../model/clientModel')
const bcrypt = require('bcryptjs')

const { generateToken, hashPassword, comparePassword } = require('./auth')

module.exports.getClient = async (req, res) => {
    const client = await clientModel.findAll()
    if (!client) {
        res.status(401).json({ erreur: "Non trouvé " })
    }
    res.status(200).send(client)
}

module.exports.insertClient = async (req, res) => {
    try {
        const { nom_client, mdp_client, email } = req.body
        const mdpHashed = await bcrypt.hash(mdp_client, 10)
        const nomTest = await clientModel.findOne({ where: { nom_client: nom_client } })
        const emailTest = await clientModel.findOne({ where: { email: email } })
        // let date = new Date()
        // let jour = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche']
        // let nomJour = jour[date.getDay()]
        // let minuteFormat = (date.getMinutes() < 10 ) ? "0"+date.getMinutes() : date.getMinutes()
        // let secondeFormat = (date.getSeconds() < 10) ? "0" + date.getSeconds() : date.getSeconds()
        if (nomTest || emailTest) {
            res.status(201).send({ Message: 'Utilisateur existant ' })
        }
        else {
            const client = await clientModel.create({ nom_client : nom_client , mdp_client: mdpHashed, email : email })
            res.status(201).send({ Message: 'Ok' })
        }
    } catch (error) {
        console.error(error)
        res.status(401).json({ erreur: "Erreur lors de l'ajout ", erreur: error })
    }
}

module.exports.updateClient = async (req, res) => {
    try {
        const { id } = req.params
        const { nom_client, mdp_client } = req.body
        const mdpHashed = await bcrypt.hash(mdp_client, 10)
        const old = await clientModel.findOne({ where: { nom_client: nom_client } })
        // let date = new Date()
        // let jour = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche']
        // let nomJour = jour[date.getDay()]
        // let minuteFormat = (date.getMinutes() < 10 ) ? "0"+date.getMinutes() : date.getMinutes()
        // let secondeFormat = (date.getSeconds() < 10) ? "0" + date.getSeconds() : date.getSeconds()
        if (old) {
            res.status(201).send({ Message: 'Nom d \'utilisateur existant ' })
        }
        else {
            const client = await clientModel.update({ nom_client : nom_client , mdp_client: mdpHashed }, { where: { id_client: id } })
            res.status(201).send({ Message: 'Ok' })
        }
    } catch (error) {
        console.error(error)
        res.status(401).json({ erreur: "Erreur lors de l'ajout ", erreur: error })
    }
}

module.exports.deleteClient = async (req, res) => {
    try {
        const { id } = req.params
        const deletedClient = await clientModel.findByPk(id)
        if (!deletedClient) {
            res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
        }
        await deletedClient.destroy()
        console.log(id)
        res.status(200).json({ message: 'Supprimé avec success !', id: id })
    } catch (error) {
        console.error(error)
        res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
    }
}

module.exports.verifyClient = async (req, res) => {
    try {
        const { email, mdp } = req.body
        const client = await clientModel.findOne({ where : { email : email } })
        if(!client){
            res.send({ token : null})
        }
        // console.log(email, mdp)
        const id = client.id_client
        const nom = client.nom_client
        const isMatch = await bcrypt.compare(mdp, client.mdp_client)
        if(isMatch){
            const token = generateToken({ email })
            // res.status(200).send({ token : token, id : id, nom : nom })
            res.status(200).send({token : token, idclient : id, nom : nom})
        }else{
            res.send({ token : null})
        }
    } catch (error) {
        console.log(error)
    }
}