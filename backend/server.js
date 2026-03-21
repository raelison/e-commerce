const express = require('express')
const cors = require('cors')
const sequelize = require('./model/sequelize')
const app = express()
const router = require('./routes/route')
const bodyParser = require('body-parser')

require('dotenv').config()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(router)
app.use(bodyParser.json())

//Static images folder
app.use('/Images', express.static('Images'))

try {
    sequelize.authenticate()
    sequelize.sync({ alter: true })
        .then(() => { console.log('Les modèles sont synchronisés') })
        .catch((error) => { console.log('Les modèles ne sont pas synchronisés : ' + error) })
} catch (error) {
    console.error('Erreur de connexion à la base de données : ', error)
}

app.listen(process.env.PORT, () => {
    console.log("Port d' écoute :", process.env.PORT);
});
