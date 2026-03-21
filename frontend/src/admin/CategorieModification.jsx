import { useEffect } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { useState } from 'react'
import { Link, useLocation, useParams } from "react-router-dom"
import { Bounce, ToastContainer, toast } from 'react-toastify'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { IoIosArrowForward } from 'react-icons/io'

import axios from 'axios'

const CategorieModification = () => {
    const { idCategorie } = useParams()
    const location = useLocation()
    const token = localStorage.getItem('token')
    // const [values, setValues] = useState({
    //     categorieReq: '',
    // });
    const [errors, setErrors] = useState({
        categorie: '',
    });
    const [categoryField, setCategoryField] = useState({
        categorie: '',
    })

    const fetchData = async () => {
        try {
            const result = await axios.get('http://localhost:2000/getCategoryById/' + idCategorie, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            setCategoryField(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        let errors = {};
        console.log('ok')
        console.log('Field : ' + JSON.stringify(categoryField))
        console.log('Voici'+categoryField.categorie)
        if (!categoryField.categorie) {
            errors.categorie = 'Nom de categorie requis';
        }
        setErrors(errors);
        if (Object.keys(errors).length === 0) {
            try {
                const result = await axios.put('http://localhost:2000/updateCategory/' + idCategorie, categoryField , {
                    headers: {
                        Authorization: 'Bearer ' + token
                    }
                });
                const { Message } = result.data
                if (Message === 'Ok') {
                    toast("Modifié avec succès !", {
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
    const annuler = () => {
        setCategoryField(categoryField.categorie,'')
    }
    useEffect(() => {
        fetchData()
    }, [idCategorie])

    return (
        <>
            <div>
                <Header />
                <ToastContainer />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/categorie"} style={{ height: '15px' }}><a><b>Catégorie</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward/> </b>
                        <b>Modification d'une catégorie</b>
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
                                <form>
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Vous êtes en train de modifier la catégorie n°{idCategorie}</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom du catégorie</label>
                                        <input type="text"
                                            className="form-control"
                                            id="nom"
                                            name="nom"
                                            aria-describedby="nom"
                                            required
                                            value={categoryField.categorie} 
                                            onChange={e => {
                                                setCategoryField({ ...categoryField, categorie : e.target.value })
                                            }}
                                        />
                                        {
                                            errors.categorie && <div className="erreur" style={{
                                                color: 'red',
                                                paddingTop: '5px'
                                            }}>
                                                <b>{errors.categorie}</b>
                                            </div>
                                        }
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{
                                            paddingBottom: '10px'
                                        }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color : 'white', backgroundColor : 'red' }} onClick={annuler}>Annuler</Button>
                                            <Button type="button" variant='contained' color='primary' style={{ width: '40%' }} onClick={handleSubmit}>Modifier</Button>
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

export default CategorieModification