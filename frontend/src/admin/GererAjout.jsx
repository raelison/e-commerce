import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation } from "react-router-dom"

import { Bounce, ToastContainer, toast } from 'react-toastify'
import { Button } from '@mui/material';

const GererAjout = () => {
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')

    const [admin, setAdmin] = useState({
        nom_admin: '',
        mdp: '',
        design: ''
    })

    const [error, setError] = useState({
        nom_admin: '',
        mdp: '',
        design: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAdmin({
            ...admin,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        let errors = {};
        if (!admin.nom) {
            errors.nom = 'Nom de l\'admin requis';
        }
        if (!admin.mdp) {
            errors.mdp = 'Mot de passe requis';
        }
        if (!admin.design) {
            errors.design = 'Designation de l\'admin requis';
        }
        setError(errors);
        if(Object.keys(errors).length === 0){
            console.log('Valide, pres à envoyer !')
        }
    }

    return (
        <>
            <div>
                <Header />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/gerer"} style={{ height: '15px' }}><a><b>Géstion des comptes</b></a></Link>
                        <b style={{ height: '10px' }}> {'>'} </b>
                        {/* <Link to={"/nourriture/nourriture-ajout"} style={{ height: '15px' }}><a><b>Ajout d'une nourriture</b></a></Link> */}
                        <b>Ajout d'une compte</b>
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
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Ajout d'une compte</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom d&apos; utilisateur*</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="nom_admin"
                                            name="nom_admin"
                                            aria-describedby="nom_admin"
                                            value={admin.nom_admin}
                                            onChange={handleChange}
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
                                        <label htmlFor="mdp" className="form-label">Mot de passe*</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="mdp"
                                            name="mdp"
                                            value={admin.mdp}
                                            onChange={handleChange}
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
                                        <label htmlFor="design" className="form-label">Designation*</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="design"
                                            name="design"
                                            value={admin.design}
                                            onChange={handleChange}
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
                                            <Button type="button" variant='contained' color='primary' style={{ width: '40%' }} onClick={handleSubmit}>Ajouter</Button>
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
export default GererAjout