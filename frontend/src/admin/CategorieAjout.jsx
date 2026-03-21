import { useEffect } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { useState } from 'react'
import { Link, useLocation } from "react-router-dom"
import axios from 'axios'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { IoIosArrowForward } from 'react-icons/io'

const CategorieAjout = () => {
    const location = useLocation()
    const token = localStorage.getItem('token')
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    const [values, setValues] = useState({
        categorieReq: '',
    });
    const [errors, setErrors] = useState({
        categorieReq: '',
    });
    const annuler = () => {
        setValues(values.categorieReq,'')
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        let errors = {};
        if (!values.categorieReq) {
            errors.categorieReq = 'Nom de categorie requis';
        }
        setErrors(errors);
        if (Object.keys(errors).length === 0) {
            try {
                const result = await axios.post('http://localhost:2000/addCategory',values, {
                    headers: {
                        Authorization: 'Bearer ' + token
                    }
                });
                const { Message } = result.data
                if(Message === 'Ok'){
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
                    setTimeout(() => {
                        window.location.href = '/categorie';
                    }, 2000)
                }
            } catch (error) {
                console.log(error)
            }
        }
    };
    useEffect(() => {
    }, [])
    return (
        <>
            <div>
                <Header />
                <ToastContainer/>
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/categorie"} style={{ height: '15px' }}><a><b>Catégorie</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward/> </b>
                        {/* <Link to={"/categorie/categorie-ajout"} style={{ height: '15px' }}><a><b>Ajout d'une categorie</b></a></Link> */}
                        <b>Ajout d'une catégorie</b>
                        <br /><br />
                        <div style={{
                            display : 'flex',
                            justifyContent : 'center',
                            alignItems : 'center',
                            alignContent : 'center',
                            paddingTop : '10%',
                            paddingBottom : '10%'
                        }}>
                            <div className="p-3 w-50 border bg-light sticked">
                                <form method="POST">
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Ajout d'une catégorie</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom du catégorie</label>
                                        <input type="text" className="form-control" id="categorieReq" name="categorieReq" aria-describedby="nom" required
                                            value={values.categorieReq} onChange={handleChange}
                                        />
                                        {
                                            errors.categorieReq && <div className="erreur" style={{
                                                color: 'red',
                                                paddingTop: '5px'
                                            }}>
                                                <b>{errors.categorieReq}</b>
                                            </div>
                                        }
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{
                                            paddingBottom: '10px'
                                        }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color : 'white', backgroundColor : 'red' }} onClick={annuler}>Annuler</Button>
                                            <Button type="button" variant='contained' color='primary' style={{ width: '40%' }} onClick={handleSubmit}>Ajouter</Button>
                                        </div>
                                        <div className="d-flex justify-content-around align-items-center">
                                            <Link to={'/categorie'}  style={{ width: '90%' }}><Button color='primary' variant='contained' style={{ width: '100%', backgroundColor : 'grey' }} >Retour</Button></Link>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}
export default CategorieAjout
