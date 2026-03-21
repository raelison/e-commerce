import { useEffect } from 'react'
import { useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { animate, motion, useAnimation } from 'framer-motion'
import { IoMdArrowDropdown, IoIosArrowDown } from 'react-icons/io';
import axios from 'axios'
import { Link, useLocation } from "react-router-dom"

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const TableAManger = () => {
    const location = useLocation()
    const [values, setValues] = useState([])
    const token = localStorage.getItem('token')


    const [openModal, setOpenModal] = useState(false);
    const [selectedTableId, setSelectedTableId] = useState(null);

    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')

    //Tri du table
    const [sortType, setSortType] = useState('asc');
    const [sortedColumn, setSortedColumn] = useState(null);
    const [rotate, setRotate] = useState(false)
    const sortData = (data, columnName, sortOrder) => {
        return [...data].sort((a, b) => {
            if (sortOrder === 'asc') {
                return a[columnName] > b[columnName] ? 1 : -1;
            } else {
                return a[columnName] < b[columnName] ? 1 : -1;
            }
        });
    };


    useEffect(() => {
        const sortedData = sortData(values, sortedColumn, sortType);
        setValues(sortedData);
    }, [sortType, sortedColumn]);

    useEffect(() => {
        getTableManger()
    }, [])


    const handleSort = (columnName) => {
        const sortOrder = sortedColumn === columnName && sortType === 'asc' ? 'desc' : 'asc';
        setSortType(sortOrder);
        setSortedColumn(columnName);
        setRotate(!rotate)
    };


    const getTableManger = async () => {
        const response = await axios.get('http://localhost:2000/getTableManger', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        });
        setValues(response.data)
    }
    const handleOpenModal = (tableId) => {
        setSelectedTableId(tableId);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedTableId(null);
    };

    const handleDelete = async () => {
        try {
            await axios.delete('http://localhost:2000/deleteTableManger/' + selectedTableId, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            // Mettre à jour la liste des catégories après suppression
            getTableManger();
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
            console.error('Erreur lors de la suppression :', error);
        }
    };



    return (
        <>
            <div>
                <Header />
                <ToastContainer />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/table"} style={{ height: '15px' }}><a><b>Table à manger</b></a></Link>
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            {/* <h1 className="h2">Vous etes dans le {pathSegment[0]}</h1> */}
                            <h5>Barre de recherche</h5>
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <div className="btn-group me-2">
                                    <Link
                                        to={"/table/table-ajout"}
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
                                        <th scope="col" style={{ width: '15%', paddingBottom: '12px' }}>
                                            Identifiant du table
                                            {/* <motion.div onClick={() => handleSort('id')} className="btn btn-sm button-icon"
                                                animate={{ rotate: sortedColumn === '' ? 180 : 0 }}
                                            >
                                                <IoIosArrowDown />
                                            </motion.div> */}
                                        </th>
                                        <th scope="col" style={{ width: '15%' }}>
                                            Type
                                            <motion.div onClick={() => handleSort('type')} className="btn btn-sm button-icon"
                                                animate={{ rotate: sortedColumn === 'type' ? 180 : 0 }}
                                            >
                                                <IoIosArrowDown />
                                            </motion.div>
                                        </th>
                                        <th scope="col" style={{ width: '20%' }}>
                                            Nombre de place
                                            <motion.div onClick={() => handleSort('nombre_place')} className="btn btn-sm button-icon"
                                                animate={{ rotate: sortedColumn === 'nombre_place' ? 180 : 0 }}
                                            >
                                                <IoIosArrowDown />
                                            </motion.div>
                                        </th>
                                        <th scope="col" style={{ width: '15%' }}>
                                            Etat
                                            <motion.div onClick={() => handleSort('etat')} className="btn btn-sm button-icon"
                                                animate={{ rotate: sortedColumn === 'etat' ? 180 : 0 }}
                                            >
                                                <IoIosArrowDown />
                                            </motion.div>
                                        </th>
                                        <th scope="col" style={{ width: '15%', textAlign: 'center' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        values.map((val) => {
                                            return <tr key={val.id_table_manger}>
                                                <th scope="row" style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.id_table_manger}</th>
                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.type}</td>
                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.nombre_place}</td>
                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.etat}</td>
                                                <td scope='row' style={{ textAlign: 'center', backgroundColor: 'transparent' }} >
                                                    <Link
                                                        to={'/table/table-modification/' + val.id_table_manger}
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
                                                    <IconButton
                                                        variant='contained'
                                                        onClick={() => handleOpenModal(val.id_table_manger)}
                                                    >
                                                        <DeleteIcon style={{
                                                            width: '20px',
                                                            color: 'red',
                                                            height: '20px'
                                                        }} />
                                                    </IconButton>
                                                </td>
                                            </tr>
                                        })

                                    }
                                </tbody>
                            </table>
                        </div>
                    </main>
                </div>
            </div>
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Confirmation de suppression</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir supprimer cet table à manger ?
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
export default TableAManger