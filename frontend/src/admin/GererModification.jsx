import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"

import axios from 'axios'

import { Bounce, ToastContainer, toast } from 'react-toastify'
import { Button } from '@mui/material';

const GererModification = () => {
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')

    const token = localStorage.getItem('token')

    const { idGerer } = useParams()

    // const [admin, setAdmin] = useState({
    //     nom_admin: '',
    //     mdp: '',
    //     design: ''
    // })
    const [nom_admin,setNom_admin] = useState('')
    const [mdp,setMpd] = useState('')
    const [design,setDesign] = useState('')


    const [error, setError] = useState({
        nom_admin: '',
        mdp: '',
        design: ''
    })

    const getAdminById = async () => {
        const response = await axios.get('http://localhost:2000/getAdminById/'+idGerer,{
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        setNom_admin(response.data.nom_admin)
        setDesign(response.data.design)
    }

    // const handleChange = (e) => {
    //     const { name, value } = e.target;
    //     setAdmin({
    //         ...admin,
    //         [name]: value,
    //     });
    // };

    const handleSubmit = async (e) => {
        e.preventDefault()
        let errors = {};
        if (!nom_admin) {
            errors.nom_admin = 'Nom de l\'admin requis';
        }
        if (!mdp) {
            errors.mdp = 'Mot de passe requis';
        }
        if (!design) {
            errors.design = 'Designation de l\'admin requis';
        }
        setError(errors);
        if (Object.keys(errors).length === 0) {
            console.log('Valide, pres à envoyer !')
        }
        if(Object.keys(errors).length === 0){
            try {
                const result = await axios.put('http://localhost:2000/updateAdmin/'+idGerer, { nom_admin,mdp,design } , {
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
                        window.location.href = '/gerer';
                    }, 2000)
                }
            } catch (error) {
                console.log(error)
            }
        }
    }

    useEffect(() => {
        getAdminById()
    },[idGerer])

    return (
        <>
            <div>
                <Header />
                <ToastContainer/>
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/gerer"} style={{ height: '15px' }}><a><b>Géstion des comptes</b></a></Link>
                        <b style={{ height: '10px' }}> {'>'} </b>
                        <b>Modification d'une compte</b>
                        <br /><br />
                        <div style={{
                            display : 'flex',
                            justifyContent : 'center',
                            alignItems : 'center',
                            alignContent : 'center',
                            paddingTop : '5%',
                            paddingBottom : '5%'
                        }}>
                            <div className="p-3 w-50 border bg-light sticked shadow">
                                <form method="POST">
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Vous etes en train de modifier le compte n°{idGerer}</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="nom_admin"
                                            name="nom_admin"
                                            aria-describedby="nom_admin"
                                            value={nom_admin}
                                            onChange={(e) => setNom_admin(e.target.value)}
                                            required
                                        />
                                        {
                                            error.nom_admin && <div className="erreur" style={{
                                                color: 'red',
                                                paddingTop: '5px',
                                                outline: 'none',
                                                borderColor: 'red'
                                            }}>
                                                <b>{error.nom_admin}</b>
                                            </div>
                                        }
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="notemath" className="form-label">Nouveau mot de passe</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="mdp"
                                            name="mdp"
                                            value={mdp}
                                            onChange={(e) => setMpd(e.target.value)}
                                            required
                                        />
                                        {
                                            error.mdp && <div className="erreur" style={{
                                                color: 'red',
                                                paddingTop: '5px',
                                                outline: 'none',
                                                borderColor: 'red'
                                            }}>
                                                <b>{error.mdp}</b>
                                            </div>
                                        }
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="notepc" className="form-label">Design</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="design"
                                            name="design"
                                            value={design}
                                            onChange={(e) => setDesign(e.target.value)}
                                            required
                                        />
                                        {
                                            error.design && <div className="erreur" style={{
                                                color: 'red',
                                                paddingTop: '5px',
                                                outline: 'none',
                                                borderColor: 'red'
                                            }}>
                                                <b>{error.design}</b>
                                            </div>
                                        }
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{
                                            paddingBottom: '10px'
                                        }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color: 'white', backgroundColor: 'red' }}>Annuler</Button>
                                            <Button type="button" variant='contained' color='primary' style={{ width: '40%' }} onClick={handleSubmit}>Modifier</Button>
                                        </div>
                                        <div className="d-flex justify-content-around align-items-center">
                                        <Link to={'/gerer'} style={{ width: '90%' }}><Button color='primary' variant='contained' style={{ width: '100%', backgroundColor: 'grey' }}>Retour</Button></Link>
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
export default GererModification