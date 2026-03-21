import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"
import axios from 'axios'


import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

//Modal
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { IoIosArrowForward } from 'react-icons/io'

const NourritureDetail = () => {
    const token = localStorage.getItem('token')
    const [product, setProduct] = useState([])
    const { idNourriture } = useParams()
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    // console.log('Token : '+localStorage.getItem('token'))
    const findProduct = async () => {
        const response = await axios.get('http://localhost:2000/getProductById/' + idNourriture, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        setProduct(response.data)
    }
    useEffect(() => {
        findProduct()
    }, [idNourriture])
    return (
        <>
            <div>
                <Header />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/nourriture"} style={{ height: '15px' }}><a><b>Nourriture</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward/> </b>
                        <b>Détail d'une nourriture</b>
                        <br /><br />
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            {/* <h1 className="h2">Vous etes dans le {pathSegment[0]}</h1> */}
                            <h4>Le produit numéro {idNourriture} </h4>
                        </div>
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                        <img src={`http://localhost:2000/${product.image}`}
                                style={{ width: '500px', height: '650px' }}
                        />
                        <div>
                            <h4>Description : {product.description}</h4>
                            <h4>Prix : {product.prix}</h4>
                        </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}

export default NourritureDetail