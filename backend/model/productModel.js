const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')
const categoryModel = require('./categoryModel')

const productModel = sequelize.define("table_product",{
    id_product : {
        type : DataTypes.INTEGER(10),
        primaryKey : true,
        autoIncrement : true,
        allowNull : false
    },
    nom : {
        type : DataTypes.STRING(30),
        allowNull : false
    },
    description : {
        type : DataTypes.STRING(512),
        allowNull : false
    },
    image : {
        type : DataTypes.STRING,
    },
    prix : {
        type : DataTypes.INTEGER(20),
        allowNull : false
    }, 
    idcategorie : {
        type : DataTypes.INTEGER(10),
        allowNull : false, 
        references : {
            model : categoryModel,
            key : 'id',
            onDelete : 'CASCADE',
            onUpdate : 'CASCADE'
        }
    }
},{
    timestamps : true  
})
productModel.belongsTo(categoryModel, {foreignKey : 'idcategorie', as : 'category'})
// user.sync()
module.exports = productModel