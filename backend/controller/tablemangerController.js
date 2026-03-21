const { where } = require('sequelize')
const { Sequelize } = require('sequelize')
const commandModel = require('../model/commandModel')
const tablemangerModel = require('../model/tablemangerModel')
class tablemangerController {
    async getTableManger(req, res) {
        try {
            const table_manger = await tablemangerModel.findAll({
                include: [
                    {
                        model: commandModel,
                        where: { statut : 0 || null },
                        attributes: [[Sequelize.fn('COUNT', Sequelize.col('table_commands.idtable')), 'nbr_commande_attente']],                                                                                                                                                                       
                        required: false
                    }
                ],
                group: ['id_table_manger']
            })
            if (!table_manger) {
                res.status(401).json({ erreur: "Table à manger non trouvé " })
            }
            res.send(table_manger)
        } catch (error) {
            console.log(error)
        }
    }

    async getTableMangerClient(req, res) {
        try {
            const table_manger = await tablemangerModel.findAll({
                include: [
                    {
                        model: commandModel,
                        where: { statut: 0 || null },
                        attributes: [[Sequelize.fn('COUNT', Sequelize.col('table_commands.idtable')), 'nbr_commande_attente']],
                        required: false     
                    }
                ],
                attributes: {
                    include: [
                        [Sequelize.literal(`(
                            SELECT COUNT(*)
                            FROM table_commands AS commands
                            WHERE commands.idtable = table_table_manger.id_table_manger
                        )`), 'nbr_commande']
                    ]
                },
                where: { etat: 'Prise' },
                group: ['table_table_manger.id_table_manger']
            });
    
            if (!table_manger) {
                return res.status(401).json({ erreur: "Table à manger non trouvée" });
            }
    
            res.send(table_manger);
        } catch (error) {
            console.error("Erreur lors de la récupération des tables à manger:", error);
            res.status(500).json({ erreur: "Erreur serveur" });
        }
    }

    async getTableMangerById(req, res) {
        const { id } = req.params
        const table_manger = await tablemangerModel.findByPk(id)
        if (!table_manger) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(table_manger)
    }

    async getNbrCommandeChecked(req, res) {
        try {
            const table = await tablemangerModel.findAll({
                where: {
                    statut: 'checked'
                }
            })
            if (!table) {
                res.status(401).json({ erreur: "Non trouvé " })
            }
            const nbrChecked = table.length
            res.send({ nbrChecked })
        } catch (error) {
            console.log(error)
        }
    }

    async getNbrCommandeNotChecked(req, res) {
        try {
            const table = await tablemangerModel.findAll({
                where: {
                    nom_client: {
                        [Sequelize.Op.ne]: null
                    },
                    statut: null
                }
            })
            if (!table) {
                res.status(401).json({ erreur: "Non trouvé " })
            }
            const nbrNotChecked = table.length
            res.send({ nbrNotChecked })
        } catch (error) {
            console.log(error)
        }
    }

    async addTableManger(req, res) {
        try {
            const { type, nombre_place } = req.body
            const table_manger = await tablemangerModel.create({ type: type, nombre_place: nombre_place })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            console.error(error)
        }
    }

    async updateTableManger(req, res) {
        try {
            const { id } = req.params
            const { type, nombre_place } = req.body
            const table_manger_updated = await tablemangerModel.findByPk(id)
            if (!table_manger_updated) {
                res.status(401).json({ erreur: "Table à manger non trouvé " })
            }
            console.log(table_manger_updated)
            await table_manger_updated.update({
                type: type,
                nombre_place: nombre_place
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: 'Erreur lors de la modification !' })
        }
    }

    async deleteTableManger(req, res) {
        try {
            const { id } = req.params
            const deletedTable = await tablemangerModel.findByPk(id)
            if (!deletedTable) {
                res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
            }
            await deletedTable.destroy()
            res.status(200).json({ message: 'Supprimé avec success !', id: id })
        } catch (error) {
            console.error(error)
            res.status(404).json({ message: 'Erreur lors de la suppression !' })
        }
    }

    async setTableManger(req, res) {
        try {
            const { id } = req.params
            const { nom_client, numero } = req.body
            const tableManger = await tablemangerModel.findByPk(id)
            if (!tableManger) {
                res.status(401).json({ erreur: "Table à manger non trouvé " })
            }
            console.log(tableManger)
            await tableManger.update({
                nom_client: nom_client,
                numero: numero,
                etat: 'Prise'
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: 'Erreur lors de la modification !' })
        }
    }

    async setOldTableManger(req, res) {
        try {
            const { id } = req.params
            const tableManger = await tablemangerModel.findByPk(id)
            if (!tableManger) {
                res.status(401).json({ erreur: "Table à manger non trouvé " })
            }
            // console.log(tableManger)
            await tableManger.update({
                nom_client: null,
                numero: null,
                etat: 'Non prise'
            })
            await commandModel.destroy({
                where : {
                    idtable : id
                }
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: 'Erreur lors de la modification !' })
        }
    }

    async updateStatut(req, res) {
        try {
            const { id } = req.params
            const { statut } = req.body
            const tablemanger = await tablemangerModel.findByPk(id)
            if (!tablemanger) {
                res.status(401).json({ erreur: "Table à manger non trouvé " })
            }
            await tablemanger.update({ statut: statut })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            res.status(404).json({ message: 'Erreur lors de la modification du statut !' })
        }
    }

    async searchTableMangerBytype(req, res) {
        const { type } = req.params
        if (type === null) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        const table_manger = await tablemangerModel.findAll({
            where: {
                type: {
                    [Sequelize.Op.like]: '%' + type + '%'
                }
            }
        })
        if (!table_manger) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(table_manger)
    }

}
module.exports = tablemangerController