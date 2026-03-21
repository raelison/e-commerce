import { useEffect } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"

import { Bounce, ToastContainer, toast } from 'react-toastify'
import { Button } from '@mui/material';

const CommandeSurPlaceModification = () => {
    const { idCommandeSurPlace } = useParams()
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    useEffect(() => {
        if(localStorage.getItem('token') === 'null'){
            window.location.href = '/login'
        }
    },[])
    return(
        <>
            <div>
                <Header />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/commande"} style={{ height: '15px' }}><a><b>Commande</b></a></Link>
                        <b style={{ height: '10px' }}> {'>'} </b>
                        <Link to={"/commande/commande-sur-place"} style={{ height: '15px' }}><a><b>Commande sur place</b></a></Link>
                        <b style={{ height: '10px' }}> {'>'} </b>
                        <b>Modification d'une commande au restaurant</b>
                        <br /><br />
                        <div className='d-flex justify-content-center align-items-center '>
                            <div className="p-3 w-50 border bg-light sticked shadow">
                                <form method="POST">
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Vous etes en train de modifier la commande sur place n°{idCommandeSurPlace}</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom</label>
                                        <input type="text" className="form-control" id="nom" name="nom" aria-describedby="nom" required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="notemath" className="form-label">Note Mathematique</label>
                                        <input type="number" step="0.25" className="form-control" id="notemath" name="notemath" min={0} max={20} required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="notepc" className="form-label">Note Physique</label>
                                        <input type="number" step="0.25" className="form-control" id="notepc" name="notepc" min={0} max={20} required />
                                        {/* <div id="indication" className="form-text mt-3" style={{ fontSize : '15px'}}>Tout les champs doivent-etre remplis.</div> */}
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{
                                            paddingBottom: '10px'
                                        }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color: 'white', backgroundColor: 'red' }}>Annuler</Button>
                                            <Button type="submit" variant='contained' color='primary' style={{ width: '40%' }}>Ajouter</Button>
                                        </div>
                                        <div className="d-flex justify-content-around align-items-center">
                                            <Link to={'/commande/commande-sur-place'} style={{ width: '90%' }}><Button color='primary' variant='contained' style={{ width: '100%', backgroundColor: 'grey' }}>Retour</Button></Link>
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
export default CommandeSurPlaceModification