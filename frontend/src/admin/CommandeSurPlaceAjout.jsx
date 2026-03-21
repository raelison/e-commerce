import { useState, useEffect } from 'react';
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"

import './globale.css'

import axios from 'axios';

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'
import VisibilityIcon from '@material-ui/icons/Visibility'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { AiOutlinePlus, AiOutlineMinus } from 'react-icons/ai'

import { IoIosArrowForward } from 'react-icons/io';

import TextField from '@mui/material/TextField'

const CommandeSurPlaceAjout = () => {
    const { id } = useParams()
    const location = useLocation()
    const token = localStorage.getItem('token')
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')

    const [quantite, setQuantite] = useState([])

    const [category, setCategory] = useState([]);
    const getCategory = async () => {
        const response = await axios.get('http://localhost:2000/getCategory', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        });
        setCategory(response.data);
    };

    const [product, setProduct] = useState([]);
    const getAllProduct = async () => {
        try {
            const response = await axios.get('http://localhost:2000/getProduct', {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            const defaultQuantite = response.data.map(() => 0)
            setQuantite(defaultQuantite)
            setProduct(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addQuantite = (id) => {
        const newQuantities = [...quantite];
        newQuantities[id] = (newQuantities[id] || 0) + 1;
        setQuantite(newQuantities);
    };

    const removeQuantite = (id) => {
        const newQuantities = [...quantite];
        newQuantities[id] = Math.max((newQuantities[id] || 0) - 1, 0);
        setQuantite(newQuantities);
    };

    const addCommand = async (idproduct, nom, prix) => {
        const quantiteP = quantite[idproduct]
        const response = await axios.post('http://localhost:2000/addCommand/' + id, { idproduct, id, quantiteP, type:'place' }, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        const { Message } = response.data
        //Ajouter au base de données
        if (Message === 'Ok') {
            console.log('Ok');
            toast("Ajouté avec succes !", {
                position: 'top-right',
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                type: 'success',
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: 'dark',
                transition: Bounce
            })
            const newQuantities = [...quantite];
            newQuantities[idproduct] = Math.max(0);
            setQuantite(newQuantities);
        }
    };

    useEffect(() => {
        getCategory()
        getAllProduct()
    }, [])

    return (
        <>
            <div>
                <Header />
                <ToastContainer />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/commande/commande-sur-place"} style={{ height: '15px' }}><a><b>Commande sur place</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward /> </b>
                        <b>Ajout d'une commande au restaurant</b>
                        <br /><br />
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2">
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <div className="btn-group me-2">
                                </div>
                            </div>
                            <Link
                                to={'/commande/commande-sur-place/voir/' + id}
                                style={{
                                    textDecoration: 'none',
                                    color: 'white'
                                }}
                            >
                                <Button
                                    variant='contained'
                                    color='primary'
                                    style={{
                                        backgroundColor: 'blue',
                                        color: 'white',
                                        padding : '10px 10px 10px 10px',
                                        borderRadius : '5px'
                                    }}
                                >
                                    Voir les commandes
                                </Button>
                            </Link>
                        </div>
                        <h5>Liste des categories</h5>
                        <div className='container'>
                            <div className="row row-cols-1 row-cols-md-3 g-4">
                                {
                                    category.map((val) => {
                                        return <>
                                            <div className="col ">
                                                <div className="card" style={{ backgroundColor: '#000B32' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                                                        <div className="card-body" style={{ color: 'white', width: '90%' }}>
                                                            <div className="card-title" style={{
                                                                color: 'white'
                                                            }}>
                                                                <h5>
                                                                    <b>Categorie : {val.categorie}</b>
                                                                </h5>
                                                                <h5>
                                                                    <b>{val.categoryCount <= 0 ? "Pas de nourriture" : val.categoryCount+" nourriture"}</b>

                                                                </h5>
                                                            </div>
                                                        </div>
                                                        <Button
                                                            style={{
                                                                color: 'white',
                                                                width: '1%',
                                                                height: '100px',
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                fontWeight: '20px'
                                                            }}
                                                            type="button"
                                                            data-bs-toggle="collapse"
                                                            data-bs-target={"#collapseExample" + val.id}
                                                            aria-expanded="false"
                                                            aria-controls={"collapseExample" + val.id}
                                                        >
                                                            <IoIosArrowForward fontWeight={20} fontSize={20} />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div >
                                        </>
                                    })
                                }
                            </div>
                        </div>
                        <hr />
                        <h5>Liste des nourritures</h5>
                        <div className='container'>
                            <div className="row row-cols-1 row-cols-md-4 g-4">
                                {
                                    product.map((val) => {
                                        return <>
                                            <div key={val.id_product} className="collapse" id={"collapseExample" + val.idcategorie}>
                                                {/* <h5 style={{ textAlign: 'center' }}>Catégorie : {val.category.categorie}</h5> */}
                                                <div className="card" style={{ backgroundColor: '#000B32', color: 'white' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                                                        <div className="card-body" style={{ color: 'white', width: '90%' }}>
                                                            <div className="card-title" style={{
                                                                display: 'flex',
                                                                justifyContent: 'space-between',
                                                                alignItems: 'center',
                                                                color: 'black'
                                                            }}>
                                                                <div>
                                                                    <h5><b style={{ color: 'white' }}>{val.nom}</b></h5>
                                                                    <p style={{ color: 'white', fontSize: '12px', paddingLeft: '20px' }}>{val.prix * quantite[val.id_product] || val.prix} Ar</p>
                                                                </div>
                                                            </div>

                                                        </div>

                                                        <div style={{ float: 'right' }}>
                                                            <Button style={{ color: 'blue', height: '35px' }} onClick={() => addQuantite(val.id_product)}><AiOutlinePlus style={{ fontSize: '25px', color: 'blue' }} /></Button>
                                                            <div style={{ textAlign: 'center', color: 'white', fontSize: '20px' }}><b>{quantite[val.id_product] || 0}</b></div>
                                                            <Button style={{ color: 'red', height: '35px' }} onClick={() => removeQuantite(val.id_product)}><AiOutlineMinus style={{ fontSize: '25px' }} /></Button>
                                                        </div>
                                                    </div>
                                                    {
                                                        quantite[val.id_product] > 0 && (
                                                            <Button
                                                                className='btn_add'
                                                                variant='contained'
                                                                color='primary'
                                                                style={{ color: 'white', height: '35px', backgroundColor: '#000B64' }}
                                                                onClick={() => addCommand(val.id_product, val.nom, val.prix)}
                                                            >
                                                                Ajouter
                                                            </Button>
                                                        )
                                                    }
                                                </div>
                                            </div >
                                        </>
                                    })
                                }
                            </div>
                        </div>
                        <br /><br /><br />
                    </main>
                </div>
            </div>
        </>
    )
}

export default CommandeSurPlaceAjout;