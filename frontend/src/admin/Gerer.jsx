import { useState, useEffect } from 'react';
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"

import axios from 'axios';

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'
import VisibilityIcon from '@material-ui/icons/Visibility'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const Gerer = () => {
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')

    const token = localStorage.getItem('token')

    const [admin, setAdmin] = useState([])

    const getAdmin = async () => {
        const response = await axios.get('http://localhost:2000/getAdmin', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        setAdmin(response.data)
        console.log(response.data)
    }

    useEffect(() => {
        getAdmin()
    }, [])

    const [openModal, setOpenModal] = useState(false);
    const [selectedAdminId, setSelectedAdminId] = useState(null);

    const handleDelete = async () => {
        try {
            await axios.delete('http://localhost:2000/deleteAdmin/' + selectedAdminId, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            // Mettre à jour la liste des catégories après suppression
            getAdmin();
            // Fermer la modal
            handleCloseModal();
            toast("Supprimé avec succes !", {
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
        } catch (error) {
            console.error('Erreur de suppression :', error);
        }
    };

    const handleOpenModal = (categoryId) => {
        setSelectedAdminId(categoryId);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedAdminId(null);
    };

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
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <h5>Barre de recherche</h5>
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <div className="btn-group me-2">
                                    <Link
                                        to={"/gerer/gerer-ajout"}
                                    >
                                        <IconButton
                                            variant='contained'
                                            style={{
                                                backgroundColor: 'green',
                                                color: 'white'
                                            }}
                                        >
                                            <AddIcon />
                                        </IconButton>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className='container'>
                            <table className="table table-striped table-hover">
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '15%' }}>Identifiant de l&apos;admin</th>
                                        <th scope="col" style={{ width: '20%' }}>Nom</th>
                                        <th scope="col" style={{ width: '20%' }}>Dernière connexion</th>
                                        <th scope="col" style={{ width: '10%' }}>Desing</th>
                                        <th scope="col" style={{ width: '20%',textAlign: 'center' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        admin.map((val) => {
                                            return (
                                                <tr key={val.id_admin}>
                                                    <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.id_admin}</th>
                                                    <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.nom_admin}</td>
                                                    <td style={{ backgroundColor: 'transparent', paddingTop: '16px'}}>{val.dernier}</td>
                                                    <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.design ? val.design : "Pas de design"}</td>
                                                    <td scope='row' style={{ textAlign: 'center', backgroundColor: 'transparent' }} >
                                                        <Link
                                                            to={'/gerer/gerer-modification/' + val.id_admin}
                                                            style={{ marginRight: '10px' }}
                                                        >
                                                            <IconButton
                                                                variant='contained'
                                                                color='primary'
                                                                aria-label='Modifier'
                                                            >
                                                                <EditIcon style={{
                                                                    width: '20px',
                                                                    height: '20px'
                                                                }} />
                                                            </IconButton>
                                                        </Link>
                                                        {
                                                            admin.length === 1 ? "Impossible de supprimer" :
                                                                <>
                                                                    <IconButton
                                                                        variant='contained'
                                                                        onClick={() => handleOpenModal(val.id_admin)}
                                                                        style={{ marginRight: '10px' }}
                                                                    >
                                                                        <DeleteIcon style={{
                                                                            width: '20px',
                                                                            color: 'red',
                                                                            height: '20px'
                                                                        }} />
                                                                    </IconButton>
                                                                </>
                                                        }
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>
                    </main>
                </div>
            </div>
            {/* Modal de confirmation de suppression */}
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Confirmation de suppression</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir supprimer cet administrateur ?
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseModal} color="primary">
                        Non
                    </Button>
                    <Button onClick={handleDelete} color="secondary">
                        Oui
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}
export default Gerer