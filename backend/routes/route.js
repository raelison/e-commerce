const Router = require('express')
const multer = require('multer')
const path = require('path')
const router = Router()
const {getUser,insertUser,updateUser,verifyUser,deleteUser} = require('../controller/userController')
const productController = require('../controller/productController')
const categoryController = require('../controller/categoryController')
const commandController = require('../controller/commandController')
const tablemangerController = require('../controller/tablemangerController')
const clientController = require('../controller/clientController')
const {getAdmin,insertAdmin,verifyAdmin,updateAdmin,deleteAdmin, getAdminById} = require('../controller/adminController')
const {sendEmail} = require('../controller/mail')
const {checkTokenMiddleware} = require('../controller/auth')

//Insert img in Product
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'Images')
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname))
    }
})
const upload = multer({
    storage : storage,
    limits  : { fileSize : '1000000' },
    fileFilter : (req,file,cb) => {
        const fileTypes = /jpeg|png|jpg|pdg|gif/
        const mimType = fileTypes.test(file.mimetype)
        const extname = fileTypes.test(path.extname(file.originalname))
        if(mimType && extname){
            return cb(null,true)
        }
        cb('Inserer une format exacte s`il vous plait !')
    } 
}).single('image')

//Only admin
// const admin = new adminController()
router.get('/getAdmin',getAdmin)
router.get('/getAdminById/:id',checkTokenMiddleware,getAdminById)
router.post('/insertAdmin',checkTokenMiddleware,insertAdmin)
router.post('/verifyAdmin',verifyAdmin)
router.put('/updateAdmin/:id',checkTokenMiddleware,updateAdmin)
router.delete('/deleteAdmin/:id',checkTokenMiddleware,deleteAdmin)

//Product
const product = new productController()

//Category
const category = new categoryController()

//TableManger
const table_manger = new tablemangerController()

//Commande
const command = new commandController()

//Route

//Client
router.get('/getClient',clientController.getClient)
router.post('/insertClient',clientController.insertClient)
router.put('/updateClient/:id',clientController.updateClient)
router.delete('/deleteClient/:id',clientController.deleteClient)
router.post('/verifyClient',clientController.verifyClient)

//Command
router.get('/getCommand',command.getCommand)
router.get('/getCommandALivre',command.getCommandALivre)
router.get('/getCommandClientId/:idclient',command.getCommandClientId)
router.get('/getNumCommandSuPlaceEnvoye',command.getNumCommandSuPlaceEnvoye)
router.get('/getNumCommandSuPlaceNEnvoye',command.getNumCommandSuPlaceNEnvoye)
router.get('/getNumCommandDoEnvoye',command.getNumCommandDoEnvoye)
router.get('/getNumCommandDoNEnvoye',command.getNumCommandDoNEnvoye)
router.get('/getCommandTotal',command.getCommandTotal)
router.get('/getByIdTable/:id',command.getByIdTable)
router.get('/generateCommand/:id',command.generateCommand)
router.post('/addCommand/:id',checkTokenMiddleware,command.addCommand)
router.post('/addCommandLivre',command.addCommandLivre)
router.put('/updateCommandStatus/:id',command.updateCommandStatus)
router.post('/updateQuantity',command.updateQuantity)
router.delete('/deleteCommand/:id',command.deleteCommand)

//TableManger
router.get('/getTableManger',table_manger.getTableManger)
router.get('/getTableMangerById/:id',table_manger.getTableMangerById)
router.get('/getTableMangerClient',table_manger.getTableMangerClient)
router.put('/updateStatut/:id',table_manger.updateStatut)
router.get('/getNbrCommandeChecked',table_manger.getNbrCommandeChecked)
router.get('/getNbrCommandeNotChecked',table_manger.getNbrCommandeNotChecked)
router.post('/addTableManger',checkTokenMiddleware,table_manger.addTableManger)
router.put('/setTableManger/:id',checkTokenMiddleware,table_manger.setTableManger)
router.put('/setOldTableManger/:id',checkTokenMiddleware,table_manger.setOldTableManger)
router.put('/updateTableManger/:id',checkTokenMiddleware,table_manger.updateTableManger)
router.delete('/deleteTableManger/:id',checkTokenMiddleware,table_manger.deleteTableManger)
router.get('/searchTableMangerBytype/:type',checkTokenMiddleware,table_manger.searchTableMangerBytype)

//User Test
router.get("/getUser",getUser)
router.post("/insertUser",insertUser)
router.put('/updateUser/:id',updateUser)
router.post('/verifyUser',verifyUser)
router.delete('/deleteUser/:id',deleteUser)

//Email
router.post("/sendEmail",sendEmail)

//Product
router.get("/getProduct",product.getProduct)
router.get("/getProductById/:id",checkTokenMiddleware,product.getProductById)
router.get("/getNameCategory/:id",checkTokenMiddleware,product.getNameCategory)
router.get("/getProductsByCategory/:id",product.getProductsByCategory)
router.get("/getSameIdCategory/:id",product.getSameIdCategory)
router.get("/searchProductByDescription/:description",checkTokenMiddleware,product.searchProductByDescription)
router.get("/searchProductByName/:nom",checkTokenMiddleware,product.searchProductByName)
router.post("/addProduct",checkTokenMiddleware,upload,product.addProduct)
router.delete("/deleteProduct/:id",checkTokenMiddleware,product.deleteProduct)
router.put("/updateProduct/:id",upload,checkTokenMiddleware,product.updateProduct)

//Category
router.get("/getCategory",category.getCategory)
router.get("/getCategoryClient",category.getCategoryClient)
router.get("/getCategoryById/:id",checkTokenMiddleware,category.getCategoryById)
router.get("/getCategoryByName",checkTokenMiddleware,category.getCategoryName)
router.post("/addCategory",checkTokenMiddleware,category.addCategory)
router.put("/updateCategory/:id",checkTokenMiddleware,category.updateCategory)
router.delete("/deleteCategory/:id",checkTokenMiddleware,category.deleteCategory)


module.exports = router