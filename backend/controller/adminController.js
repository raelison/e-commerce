const adminModel = require('../model/adminModel')
const bcrypt = require('bcryptjs')

const { generateToken, hashPassword, comparePassword } = require('./auth')

module.exports.getAdmin = async (req, res) => {
    const admin = await adminModel.findAll()
    if (!admin) {
        res.status(401).json({ erreur: "Non trouvé " })
    }
    res.send(admin)
}

module.exports.getAdminById = async (req, res) => {
    const { id } = req.params
    const admin = await adminModel.findByPk(id)
    if (!admin) {
        res.status(401).json({ erreur: "Non trouvé " })
    }
    res.send(admin)
}

module.exports.insertAdmin = async (req, res) => {
    try {
        const { nom_admin, design, mdp } = req.body
        const mdpHashed = await bcrypt.hash(mdp, 10)
        const old = await adminModel.findOne({ where: { nom_admin: nom_admin } })
        let date = new Date()
        let jour = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche']
        let nomJour = jour[date.getDay()]
        let minuteFormat = (date.getMinutes() < 10 ) ? "0"+date.getMinutes() : date.getMinutes()
        let secondeFormat = (date.getSeconds() < 10) ? "0" + date.getSeconds() : date.getSeconds()
        if (old) {
            res.status(201).send({ Message: 'Nom d \'utilisateur existant ' })
        }
        else {
            const admin = await adminModel.create({ nom_admin, design, mdp: mdpHashed, dernier : 'Le '+nomJour+", "+date.getHours()+":"+minuteFormat+":"+secondeFormat+" en "+date.getFullYear() })
            res.status(201).send({ Message: 'Ok' })
        }
    } catch (error) {
        console.error(error)
        res.status(401).json({ erreur: "Erreur lors de l'ajout ", erreur: error })
    }
}

module.exports.updateAdmin = async (req, res) => {
    try {
        const { nom_admin, design, mdp } = req.body
        const { id } = req.params
        const mdpHashed = await bcrypt.hash(mdp, 10)
        // const old = await adminModel.findOne({ where: { nom_admin: nom_admin } })
        await adminModel.update({ nom_admin, design, mdp: mdpHashed }, { where: { id_admin: id } })
        res.status(200).json({ Message: 'Ok' })

    } catch (error) {
        console.error(error)
        res.status(404).json({ message: 'Erreur lors de la modification !' })
    }
}

module.exports.deleteAdmin = async (req, res) => {
    try {
        const { id } = req.params
        const deletedAdmin = await adminModel.findByPk(id)
        if (!deletedAdmin) {
            res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
        }
        await deletedAdmin.destroy()
        console.log(id)
        res.status(200).json({ message: 'Supprimé avec success !', id: id })
    } catch (error) {
        console.error(error)
        res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
    }
}

module.exports.verifyAdmin = async (req, res) => {
    try {
        const { nom_admin, mdp } = req.body
        const admin = await adminModel.findOne({ where: { nom_admin } })
        let date = new Date()
        let jour = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche']
        let nomJour = jour[date.getDay()]
        let minuteFormat = (date.getMinutes() < 10 ) ? "0"+date.getMinutes() : date.getMinutes()
        if (!admin) {
            res.status(401).json({ token: null })
        }
        const isMatch = await bcrypt.compare(mdp, admin.mdp)
        if (isMatch) {
            const token = generateToken({ nom_admin })
            // const decoded = jwt.decode(token, {})
            await admin.update({ dernier : 'Le '+nomJour+", "+date.getHours()+":"+minuteFormat+":"+date.getSeconds()+" en "+date.getFullYear() })
            res.status(200).send({ token: token })
        } else {
            res.json({ token: null })
        }
    } catch (error) {
        console.error(error)
    }
}
