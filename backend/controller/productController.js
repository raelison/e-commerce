const { Sequelize, where } = require('sequelize')
const categoryModel = require('../model/categoryModel')
const productModel = require('../model/productModel')
const commandModel = require('../model/commandModel')

async function updateCommandPrice(productId, newPrice) {
    try {
        const commands = await commandModel.findAll({ where: { idnourriture: productId } })
        await Promise.all(commands.map(async (command) => {
            const newTotal = command.quantite * newPrice
            await command.update({ total: newTotal })
        }))
    } catch (error) {
        console.log(error)
    }
}

class productController {
    async getProduct(req, res) {
        try {
            const product = await productModel.findAll({
                include: {
                    model: categoryModel,
                    as: 'category',
                    attributes: ['categorie']
                },
                order: [[{ model: categoryModel, as: 'category' }, 'categorie', 'ASC']]
            })
            if (!product) {
                res.status(401).json({ erreur: "Non trouvé " })
            }
            res.send(product)
        } catch (error) {
            console.log(error)
        }
    }

    async getProductsByCategory(req, res) {
        const { id } = req.params
        let product = null
        if (id === 'Toutes les categories') {
            product = await productModel.findAll({
                include: {
                    model: categoryModel,
                    as: 'category',
                    attributes: ['categorie']
                },
                order: [[{ model: categoryModel, as: 'category' }, 'categorie', 'ASC']]
            })
        }
        else {
            product = await productModel.findAll({
                where: { idcategorie: id },
                include: [{ model: categoryModel, as: 'category' }],
                order: [[{ model: categoryModel, as: 'category' }, 'categorie', 'ASC']]
            })
        }
        // if (!product) {
        //     res.status(401).json({ erreur: "Non trouvé " })
        //     product = producAll
        // }
        res.send(product)
    }

    async getProductById(req, res) {
        const { id } = req.params
        const product = await productModel.findByPk(id)
        if (!product) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(product)
    }

    async getNameCategory(req, res) {
        const { id } = req.params
        const product = await productModel.findOne({
            where: { idcategorie: id },
            include: {
                model: categoryModel,
                as: 'category',
                attributes: ['categorie']
            },
            attributes: []
        })
        if (!product) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(product)
    }

    async getSameIdCategory(req, res) {
        const { id } = req.params
        const product = await productModel.findAll({
            where: { idcategorie: id },
            // attributes : []
        })
        const nbr = product.length
        if (!product) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        // res.send({ "Produits": product, "Nombre": nbr })
        res.send(product)
    }

    async searchProductByDescription(req, res) {
        const { description } = req.params
        const product = await productModel.findAll({
            where: {
                description: {
                    [Sequelize.Op.like]: '%' + description + '%'
                }
            },
            include: {
                model: categoryModel,
                as: 'category',
                attributes: ['categorie']
            }
        })
        if (!product) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(product)
    }

    async searchProductByName(req, res) {
        const { nom } = req.params
        if (nom === null) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        const product = await productModel.findAll({
            include: {
                model: categoryModel,
                as: 'category',
                attributes: ['categorie']
            },
            where: {
                nom: {
                    [Sequelize.Op.like]: '%' + nom + '%'
                }
            }
        })
        if (!product) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(product)
    }

    async addProduct(req, res) {
        try {
            const { nom, description, prix, idcategorie } = req.body
            const image = req.file ? req.file.path : null
            const newProduct = await productModel.create({
                nom: nom,
                description: description,
                image: image,
                prix: prix,
                idcategorie: idcategorie
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            console.error(error)
            res.status(401).json({ erreur: "Erreur lors de l'ajout " })
        }
    }



    async updateProduct(req, res) {
        try {
            const { id } = req.params
            const { nom, description, prix, idcategorie } = req.body
            const image = req.file ? req.file.path : null
            const updatedProduct = await productModel.findByPk(id)
            if (!updatedProduct) {
                res.status(404).json({ message: 'Erreur lors de la modification !' })
            }
            const rest = await updatedProduct.update({
                nom: nom,
                description: description,
                image: image || updatedProduct.image,
                prix: prix,
                idcategorie: idcategorie
            })
            await updateCommandPrice(id, prix)
            // const commande = await commandModel.findAll({ where : { idnourriture : id } })
            // await Promise.all(commande.map(async (command) => {
            //     await command.update({
            //         updatedPrice : prix
            //     })
            // }))
            // if(rest && commande){
            //     res.status(200).send({Message : 'Ok'})
            // }
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            console.error(error)
            res.status(404).json({ message: 'Erreur lors de la modification !' })
        }
    }

    async deleteProduct(req, res) {
        try {
            const { id } = req.params
            // await productModel.destroy({where : {idcategorie:id}})
            const deletedProduct = await productModel.findByPk(id)
            if (!deletedProduct) {
                res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
            }
            await deletedProduct.destroy()
            res.status(200).json({ message: 'Supprimé avec success !', id: id })
        } catch (error) {
            console.error(error)
            res.status(404).json({ message: 'Erreur lors de la suppression !' })
        }
    }
}

module.exports = productController