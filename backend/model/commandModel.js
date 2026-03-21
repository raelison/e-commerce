const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')
const productModel = require('./productModel')
const tablemangerModel = require('./tablemangerModel')
const clientModel = require('./clientModel')

const commandModel = sequelize.define("table_command",{
    id_command : {
        type : DataTypes.INTEGER(10),
        primaryKey : true,
        autoIncrement : true,
        allowNull : false
    },
    idnourriture : {
        type : DataTypes.INTEGER(10),
        allowNull : true, 
        references : {
            model : productModel,
            key : 'id_product',
            onDelete : 'CASCADE',
            onUpdate : 'CASCADE'
        }
    },
    idclient : {
        type : DataTypes.INTEGER(10),
        allowNull : true, 
        references : {
            model : clientModel,
            key : 'id_client',
            onDelete : 'CASCADE',
            onUpdate : 'CASCADE'
        }
    },
    idtable : {
        type : DataTypes.INTEGER(10),
        allowNull : true, 
        references : {
            model : tablemangerModel,
            key : 'id_table_manger',
            onDelete : 'CASCADE',
            onUpdate : 'CASCADE'
        }
    },
    quantite : {
        type : DataTypes.INTEGER(10),
        allowNull : true, 
    },
    total : {
        type : DataTypes.INTEGER(15),
        allowNull : true, 
    },
    date : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    statut : {
        type : DataTypes.STRING,
        allowNull : true, 
        defaultValue : null
    },
    type : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    dateLivraison : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    heureLivraison : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    phone : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    adress : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    email : {
        type : DataTypes.STRING,
        allowNull : true, 
    },
    modePayement : {
        type : DataTypes.STRING,
        allowNull : true, 
    },

})
commandModel.belongsTo(productModel, { foreignKey : 'idnourriture', as : 'nourriture' })
commandModel.belongsTo(tablemangerModel, { foreignKey : 'idtable', as : 'table' })
commandModel.belongsTo(clientModel, { foreignKey : 'idclient', as : 'client' })

tablemangerModel.hasMany(commandModel, { foreignKey : 'idtable'})

module.exports = commandModel