const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')

const categoryModel = sequelize.define("table_categories",{
    id : {
        type : DataTypes.INTEGER(10),
        primaryKey : true,
        autoIncrement : true,
        allowNull : false
    },
    categorie : {
        type : DataTypes.STRING(20),
        allowNull : false
    }
},{
    timestamps : true  
})
// user.sync()
module.exports = categoryModel