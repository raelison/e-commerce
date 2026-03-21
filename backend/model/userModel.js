const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')

const userModel = sequelize.define("table_user",{
    nom : {
        type : DataTypes.STRING(30),
        allowNull : false
    },
    mdp : {
        type : DataTypes.STRING(50),
        allowNull : false
    },
    img : {
        type : DataTypes.STRING,
        allowNull : true
    }
},{
    timestamps : true  
})
// user.sync()
module.exports = userModel