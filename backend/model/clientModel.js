const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')
const bcrypt = require('bcryptjs')

const clientModel = sequelize.define("table_client", {
    id_client : {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nom_client : {
        type: DataTypes.STRING,
        allowNull: false
    },
    email : {
        type: DataTypes.STRING,
        allowNull: false
    },
    mdp_client : {
        type: DataTypes.STRING,
        allowNull: false
    },
    derniere_connexion : {
        type : DataTypes.STRING,
        allowNull : true
    }
}, {
    timestamps: true
})
clientModel.comparePassword = async (mdp, hashedPassword) => {
    return await bcrypt.compare(mdp, hashedPassword)
}
// adminModel.sync()
module.exports = clientModel