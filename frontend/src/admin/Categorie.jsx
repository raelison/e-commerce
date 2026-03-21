import React, { useEffect, useState } from 'react';
import Header from './code/Header';
import SidebarNav from './code/SidebarNav';
import { Link, useLocation } from "react-router-dom";
import axios from 'axios';
import { IoIosArrowDown } from 'react-icons/io';
import { motion } from 'framer-motion';


import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

//Modal
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';


//Table
import Table from '@material-ui/core/Table';
import TableHead from '@material-ui/core/TableHead';
import TableBody from '@material-ui/core/TableBody';
import TableRow from '@material-ui/core/TableRow';
import TableCell from '@material-ui/core/TableCell';
import TableSortLabel from '@material-ui/core/TableSortLabel';

const Categorie = () => {
    const location = useLocation();
    const token = localStorage.getItem('token');
    const [category, setCategory] = useState([]);

    const [openModal, setOpenModal] = useState(false);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);

    const pathSegment = location.pathname.split('/').filter(segment => segment !== '');

    const getCategory = async () => {
        const response = await axios.get('http://localhost:2000/getCategory', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        });
        setCategory(response.data);
    };

    useEffect(() => {
        getCategory();
    }, []);

    const handleDelete = async () => {
        try {
            await axios.delete('http://localhost:2000/deleteCategory/' + selectedCategoryId, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            // Mettre à jour la liste des catégories après suppression
            getCategory();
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
        console.log(categoryId)
        setSelectedCategoryId(categoryId);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedCategoryId(null);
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
                        <Link to={"/categorie"} style={{ height: '15px' }}><a><b>Catégorie</b></a></Link>
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <h5>Barre de recherche</h5>
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <div className="btn-group me-2">
                                    <Link
                                        to={"/categorie/categorie-ajout"}
                                    >
                                        <IconButton
                                            variant='contained'
                                            style={{
                                                backgroundColor: 'green',
                                                color: 'white'
                                            }}
                                        >
                                            <AddIcon/>
                                        </IconButton>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className='container'>
                            <table className="table table-striped table-hover">
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '33.3%', paddingBottom: '12px' }}>
                                            Identifiant du Categorie
                                        </th>
                                        <th scope="col" style={{ width: '33.3%' }}>
                                            Nom
                                        </th>
                                        <th scope="col" style={{ width: '33.3%', textAlign: 'center' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        category.map((val) => {
                                            return (
                                                <tr key={val.id} >
                                                    <td scope="row" style={{ backgroundColor: 'transparent', paddingTop : '16px' }}><b>{val.id}</b></td>
                                                    <td style={{ backgroundColor: 'transparent', paddingTop : '16px' }}>{val.categorie}</td>
                                                    <td scope='row' style={{ textAlign: 'center', backgroundColor: 'transparent' }} >
                                                        <Link
                                                            to={'/categorie/categorie-modification/' + val.id}
                                                            style={{ marginRight: '10px' }}
                                                        >
                                                            <IconButton
                                                                variant='contained'
                                                                color='primary'
                                                                aria-label='Modifier'
                                                            >
                                                                <EditIcon style={{
                                                                width : '20px',
                                                                height : '20px'
                                                            }}/>
                                                            </IconButton>
                                                        </Link>
                                                        {/* <button className='btn btn-sm btn-danger' onClick={() => handleOpenModal(val.id)}>Supprimer</button> */}
                                                        <IconButton
                                                            variant='contained'
                                                            onClick={() => handleOpenModal(val.id)}
                                                        >
                                                            <DeleteIcon style={{
                                                                width : '20px',
                                                                color : 'red',
                                                                height : '20px'
                                                            }}/>
                                                        </IconButton>
                                                    </td>
                                                </tr>
                                            );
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
                    Êtes-vous sûr de vouloir supprimer cet categorie ?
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
    );
};

export default Categorie;