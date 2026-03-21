const { where } = require('sequelize')
const commandModel = require('../model/commandModel')
const productModel = require('../model/productModel')
const tablemangerModel = require('../model/tablemangerModel')
const command = require('nodemon/lib/config/command')
const clientModel = require('../model/clientModel')

class commandController {

    async getCommand(req, res) {
        const command = await commandModel.findAll({
            include: {
                model: productModel,
                as: 'nourriture',
                attributes: ['nom', 'prix']
            }
        })
        res.json(command)
    }

    async getCommandALivre(req, res) {
        const command = await commandModel.findAll({
            where : { type: 'domicile' },
            include : { model : clientModel, as : 'client' } 
        })
        res.json(command)
    }

    async getCommandClientId(req, res) {
        const { idclient } = req.params
        const command = await commandModel.findAll({
            where: { idclient: idclient },
            include: [
                { model: clientModel, as: 'client' },
                {
                    model: productModel,
                    as: 'nourriture',
                    attributes: ['nom', 'prix', 'image']
                }
            ],
        })
        // product = await productModel.findAll({
        //     where: { idcategorie: id },
        //     include: [{ model: categoryModel, as: 'category' }],
        //     order: [[{ model: categoryModel, as: 'category' }, 'categorie', 'ASC']]
        // })
        res.json(command)
    }

    async getNumCommandSuPlaceEnvoye(req, res) {
        const command = await commandModel.findAll({ where: { statut: '1', type: 'place' } })
        const nbr = command.length
        res.json({ nbr: nbr })
    }

    async getNumCommandSuPlaceNEnvoye(req, res) {
        const command = await commandModel.findAll({ where: { statut: null, type: 'place' } })
        const nbr = command.length
        res.json({ nbr: nbr })
    }

    async getNumCommandDoEnvoye(req, res) {
        const command = await commandModel.findAll({ where: { statut: '1', type: 'domicile' } })
        const nbr = command.length
        res.json({ nbr: nbr })
    }

    async getNumCommandDoNEnvoye(req, res) {
        const command = await commandModel.findAll({ where: { statut: null, type: 'domicile' } })
        const nbr = command.length
        res.json({ nbr: nbr })
    }

    async getCommandTotal(req, res) {
        const command = await commandModel.findAll({
            include: {
                model: productModel,
                as: 'nourriture',
                attributes: ['nom']
            }
        })
        const somme = command.reduce((val, command) => val + command.total, 0)
        res.json(somme)
    }

    async updateQuantity(req, res) {
        // const { id_command, quantite } = req.body;
        // const command = await commandModel.findByPk(id_command)
        // const total = command.total
        // const nourriture = await productModel.findByPk(command.idnourriture)
        // const prix = nourriture.prix
        // try {
        //     const result = await commandModel.update({ quantite : quantite, total : quantite === 0 ? prix : prix * quantite }, {
        //         where: { id_command }
        //     });
        //     if (result[0] === 0) {
        //         res.status(404).send('Commande non trouvée');
        //     } else {
        //         res.send('Quantité mise à jour avec succès');
        //     }
        // } catch (error) {
        //     console.error(error);

        // }
        const { id_command, quantite, total } = req.body;
        try {
            const result = await commandModel.update({ quantite, total }, {
                where: { id_command }
            });
            if (result[0] === 0) {
                res.status(404).send('Commande non trouvée');
            } else {
                res.send('Quantité et total mis à jour avec succès');
            }
        } catch (error) {
            console.error(error);
            res.status(500).send('Erreur lors de la mise à jour de la quantité et du total');
        }
    }

    async updateCommandStatus(req, res) {
        try {
            const { id } = req.params;
            const { statut } = req.body;
            // Trouver la commande correspondante dans la base de données
            const commande = await commandModel.findByPk(id);
            if (!commande) {
                return res.status(404).json({ success: false, message: 'La commande n\'existe pas' });
            }

            // Mettre à jour le statut de la commande
            commande.statut = statut;
            await commande.save();

            // Répondre avec succès
            return res.status(200).json({ success: true, message: 'Statut de la commande mis à jour avec succès' });
        } catch (error) {
            console.error('Erreur lors de la mise à jour du statut de la commande :', error);
            return res.status(500).json({ success: false, message: 'Erreur lors de la mise à jour du statut de la commande' });
        }
    }

    async getCheckedCommandByIdTable(req, res) {
        try {
            const { id } = req.params
            const command = await commandModel.findAll({
                where: {
                    idtable: id,
                    statut: checked
                }
            })
            if (!command) {
                res.status(404).json({ message: 'Erreur !', id: id })
            }
            res.status(200).send(command)
        } catch (error) {
            console.log(error)
        }
    }

    async addCommand(req, res) {
        try {
            const { id } = req.params
            const { idproduct, quantiteP, type } = req.body
            const product = await productModel.findByPk(idproduct)
            const prix = product.prix
            let date = new Date()
            let jour = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
            let nomJour = jour[date.getDay()]
            let minuteFormat = (date.getMinutes() < 10) ? "0" + date.getMinutes() : date.getMinutes()
            let secondeFormat = (date.getSeconds() < 10) ? "0" + date.getSeconds() : date.getSeconds()
            const command = await commandModel.create({
                idnourriture: idproduct,
                idtable: id,
                quantite: quantiteP,
                total: quantiteP * prix,
                date: nomJour + " " + date.getHours() + ":" + minuteFormat + ":" + secondeFormat,
                type: type
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: error })
        }
    }

    async addCommandLivre(req, res) {
        try {
            const { idproduct, idclient, quantiteP, type, phone, adresss, heureLivraison,dateLivraison, modePayment} = req.body
            const product = await productModel.findByPk(idproduct)
            const prix = product.prix
           
            const commandALivrer = await commandModel.create({
                idnourriture: idproduct,
                idclient: idclient,
                quantite: quantiteP,
                total: quantiteP * prix,
                type: type,
                phone: phone,
                adresss: adresss,
                heureLivraison: heureLivraison,
                dateLivraison: dateLivraison,
                modePayment: modePayment
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: error })
        }
    }

    async deleteCommand(req, res) {
        try {
            const { id } = req.params
            const command = await commandModel.findByPk(id)
            console.log(command)
            if (!command) {
                res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
            }
            await command.destroy()
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: 'Erreur' })
        }
    }

    async getByIdTable(req, res) {
        try {
            const { id } = req.params
            const command = await commandModel.findAll({
                where: {
                    idtable: id
                },
                include: [
                    {
                        model: productModel,
                        as: 'nourriture',
                        attributes: ['nom', 'prix']
                    },
                    {
                        model: tablemangerModel,
                        as: 'table',
                        attributes: ['nom_client']
                    }
                ]
            })
            // const nbr = command.length
            // const total = command.reduce((res, command) => res + command.total, 0)
            res.send(command)
        } catch (error) {
            res.status(404).json({ message: error })
        }
    }

    async generateCommand(req, res) {
        try {
            const { id } = req.params
            const commande = await commandModel.findAll({
                where: { idtable: id },
                include: {
                    model: productModel,
                    as: 'nourriture',
                    attributes: ['nom']
                }
            })
            let nom_nourritue = []
            const total = commande.reduce((val, commande) => val + commande.total, 0)
            commande.forEach(commande => {
                nom_nourritue.push(commande.nourriture.nom)
            })
            commande.forEach(commande => {
                const { nom } = commande.nourriture
                const { quantite, total, date } = commande
                const prix = total / quantite
                console.log(`| ${nom.padEnd(17)} | ${quantite.toString().padEnd(13)} | ${prix.toString().padEnd(17)} | ${date.padEnd(17)} |`)
            })
            console.log('TOTAL A PAYER : ' + total)
            // commande.array.forEach(() => {
            //     console.log(commande)
            // });
            const table = await tablemangerModel.findOne({ where: { id_table_manger: id } })
            const nom = table.nom_client
            const numero = table.numero
            if (!commande) {
                res.status(404).json({ message: 'Non trouvé !' })
            }
            res.status(200).json({ commande, nom: nom, numero: numero, total: total })
        } catch (error) {
            res.status(404).json({ message: error })
        }
    }

}

module.exports = commandController