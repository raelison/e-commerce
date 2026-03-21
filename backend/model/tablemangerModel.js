const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')
const commandModel = require('./commandModel')

const tablemangerModel = sequelize.define("table_table_manger",{
    id_table_manger : {
        type : DataTypes.INTEGER(10),
        primaryKey : true,
        autoIncrement : true,
        allowNull : false
    },
    type : {
        type : DataTypes.STRING(30),
        allowNull : false
    },
    nombre_place : {
        type : DataTypes.INTEGER(5),
        allowNull : false
    },
    etat : {
        type : DataTypes.STRING,
        defaultValue : 'Non prise',
        allowNull : false
    },
    nom_client : {
        type : DataTypes.STRING,
        allowNull : true
    },
    numero : {
        type : DataTypes.STRING,
        allowNull : true
    },
    statut : {
        type : DataTypes.STRING,
        allowNull : true
    }
},{
    timestamps : true  
})
// tablemangerModel.hasMany(commandModel, { foreignKey : 'idtable'})
// user.sync()
module.exports = tablemangerModel