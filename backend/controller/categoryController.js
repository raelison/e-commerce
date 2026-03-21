const { where } = require('sequelize')
const categoryModel = require('../model/categoryModel')
const productModel = require('../model/productModel')
class categoryController {
    async getCategory(req, res) {
        // const category = await categoryModel.findAll()
        // if(!category){
        //     res.status(401).json({erreur : "Non trouvé "})
        // }

        // res.json(category)
        try {
            const products = await productModel.findAll({
                include: {
                    model: categoryModel,
                    as: 'category',
                    attributes: ['categorie']
                }
            });

            const categoryCounts = {}; // Map to store category counts

            products.forEach(product => {
                const category = product.category.categorie;
                categoryCounts[category] = (categoryCounts[category] || 0) + 1; // Increment count for each product in category
            });

            const categories = await categoryModel.findAll(); // Get all categories

            // Combine categories with counts
            const categoriesWithCounts = categories.map(category => ({
                ...category.toJSON(),
                categoryCount: categoryCounts[category.categorie] || 0 // Use count from categoryCounts, or 0 if not found
            }));

            res.send(categoriesWithCounts); // Send categories with counts
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    async getCategoryClient(req,res){
        try{
            const category = await categoryModel.findAll()
            res.send(category)
        }catch(error){
            console.log(error)
        }
    }

    async getCategoryName(req, res) {
        const category = await categoryModel.findAll({ attributes: ['categorie'] })
        if (!category) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(category)
    }

    async getCategoryById(req, res) {
        const { id } = req.params
        const category = await categoryModel.findByPk(id)
        if (!category) {
            res.status(401).json({ erreur: "Non trouvé " })
        }
        res.send(category)
    }

    async addCategory(req, res) {
        try {
            const { categorieReq } = req.body
            const categorie = await categoryModel.create({
                categorie: categorieReq
            })
            res.status(200).send({ Message: 'Ok' })
        } catch (error) {
            console.error(error)
            res.status(401).json({ erreur: "Erreur lors de l'ajout " })
        }
    }

    async deleteCategory(req, res) {
        try {
            const { id } = req.params
            await productModel.destroy({ where: { idcategorie: id } })
            const deletedCategory = await categoryModel.findByPk(id)
            if (!deletedCategory) {
                res.status(404).json({ message: 'Erreur lors de la suppression !', id: id })
            }
            await deletedCategory.destroy()
            res.status(200).json({ message: 'Supprimé avec success !', id: id })
        } catch (error) {
            console.error(error)
            res.status(404).json({ message: 'Erreur lors de la suppression !' })
        }
    }

    async updateCategory(req, res) {
        try {
            const { categorie } = req.body
            const { id } = req.params
            const updatedCategory = await categoryModel.findByPk(id)
            if (!updatedCategory) {
                res.status(404).json({ message: 'Erreur lors de la modification !' })
            }
            console.log(updatedCategory.categorie)
            await updatedCategory.update({
                categorie: categorie
            })
            res.status(200).json({ Message: 'Ok' })
        } catch (error) {
            console.error(error)
            res.status(404).json({ message: 'Erreur lors de la modification !' })
        }
    }
}
module.exports = categoryController