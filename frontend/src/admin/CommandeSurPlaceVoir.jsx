import { useState, useEffect } from 'react';
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"

import './globale.css'

import axios from 'axios';

import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

import { IoIosArrowForward } from 'react-icons/io';

const CommandeSurPlaceVoir = () => {
    const { id } = useParams()
    const location = useLocation()
    const [command, setCommand] = useState([])
    const [nomClient, setNomClient] = useState('')
    const token = localStorage.getItem('token')
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')

    const [openModal, setOpenModal] = useState(false);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);

    const getCommand = async () => {
        const response = await axios.get('http://localhost:2000/getByIdTable/' + id, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        setCommand(response.data)
        setNomClient(response.data[0].table.nom_client)
    }

    const somme = command.reduce((val, command) => val + command.total, 0)

    useEffect(() => {
        getCommand()
    }, [id])

    const handleOpenModal = (categoryId) => {
        setSelectedCategoryId(categoryId);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedCategoryId(null);
    };

    const handleDelete = async () => {
        try {
            const id = selectedCategoryId
            const response = await axios.delete('http://localhost:2000/deleteCommand/' + id, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            const { Message } = response.data
            if (Message === 'Ok') {
                console.log('Succes !')
                getCommand()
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
                setSelectedCategoryId(null);
            }
        } catch (error) {
            console.error('Erreur de suppression :', error);
        }
    };

    const upSt = async (id, statut) => {
        try {
            const response = await axios.put(`http://localhost:2000/updateCommandStatus/${id}`, {
                statut: !statut
                // statut: !command.find(item => item.id_command === id).statut // Inverser le statut actuel
            });
            if (response.data.success) {
                getCommand();
                console.log(statut)
            } else {
                console.error('Erreur lors de la mise à jour du statut de la commande ');
            }
        } catch (error) {
            console.error('Erreur lors de la mise à jour du statut de la commande :', error);
        }
    };

    return (
        <>
            {
                command && (
                    <div>
                        <Header />
                        <ToastContainer />
                        <div className="d container-fluid">
                            <SidebarNav />
                            <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                                <br />
                                <Link to={"/commande"} style={{ height: '15px' }}><a><b>Commande</b></a></Link>
                                <b style={{ height: '10px' }}> <IoIosArrowForward /> </b>
                                <Link to={"/commande/commande-sur-place"} style={{ height: '15px' }}><a><b>Commande sur place</b></a></Link>
                                <b style={{ height: '10px' }}> <IoIosArrowForward /> </b>
                                <Link to={"/commande/commande-sur-place/ajout/" + id} style={{ height: '15px' }}><a><b>Ajout d'une commande au restaurant</b></a></Link>
                                <b style={{ height: '10px' }}> <IoIosArrowForward /> </b>
                                <b>Voir les commandes</b>
                                <br /><br />
                                <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                                    <h5>{nomClient}, total à payer : {somme} AR</h5>
                                    <div className="btn-toolbar mb-2 mb-md-0">
                                        <div className="btn-group me-2">
                                            <button type="button" className="btn btn-outline-secondary">Ajouter</button>
                                        </div>
                                    </div>
                                </div>
                                <div className='container'>
                                    <table className="table table-striped table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col" style={{ width: '15%' }}>Nourriture</th>
                                                <th scope="col" style={{ width: '15%' }}>Prix</th>
                                                <th scope="col" style={{ width: '15%' }}>Quantité</th>
                                                <th scope="col" style={{ width: '15%' }}>Total</th>
                                                <th scope='col' style={{ widows: '10%' }}>Statut</th>
                                                <th scope="col" style={{ width: '20%' }}>Date</th>
                                                <th scope="col" style={{ textAlign: 'center' }}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                command.map((val) => {
                                                    return (
                                                        <tr key={val.id_command}>
                                                            <th style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.nourriture.nom}</th>
                                                            <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.nourriture.prix}</td>
                                                            <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.quantite}</td>
                                                            <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.total}</td>
                                                            <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>
                                                                <input
                                                                    type='checkbox'
                                                                    checked={val.statut} // Utilisez directement la valeur du statut pour déterminer si la case est cochée ou non
                                                                    onChange={() => upSt(val.id_command, val.statut)} // Appel à la fonction de mise à jour du statut lorsque la case est cocher
                                                                />
                                                            </td>
                                                            <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.date}</td>
                                                            <td className='supprimer' scope='row' style={{ textAlign: 'center', backgroundColor: 'transparent', color: 'red' }} >
                                                                <IconButton
                                                                    variant='contained'
                                                                    onClick={() =>
                                                                        handleOpenModal(val.id_command)
                                                                    }
                                                                >
                                                                    <DeleteIcon style={{
                                                                        width: '20px',
                                                                        color: 'red',
                                                                        height: '20px'
                                                                    }} />
                                                                </IconButton>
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
                )
            }
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Confirmation de suppression</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir supprimer cette commande ?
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

export default CommandeSurPlaceVoir