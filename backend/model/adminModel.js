const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')
const bcrypt = require('bcryptjs')

const adminModel = sequelize.define("table_admin", {
    id_admin : {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    nom_admin : {
        type: DataTypes.STRING,
        allowNull: false
    },
    mdp : {
        type: DataTypes.STRING,
        allowNull: false
    },
    design : {
        type : DataTypes.STRING,
        allowNull : true
    },
    dernier : {
        type : DataTypes.STRING,
    }
}, {
    timestamps: true
})
adminModel.comparePassword = async (mdp, hashedPassword) => {
    return await bcrypt.compare(mdp, hashedPassword)
}
// adminModel.sync()
module.exports = adminModel