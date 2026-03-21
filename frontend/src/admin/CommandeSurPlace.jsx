import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation } from "react-router-dom"

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

import { IoIosArrowForward } from 'react-icons/io';

import axios from 'axios';

const CommandeSurPlace = () => {
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    const token = localStorage.getItem('token')
    const [openModal, setOpenModal] = useState(false);
    const [idTable, setIdTable] = useState(null)

    const [valueTable, setValueTable] = useState({
        nom_client: '',
        numero: ''
    })

    const [errorTable, setErrorTable] = useState({
        nom_client: '',
        numero: ''
    })

    const [values, setValues] = useState([])
    const getTableManger = async () => {
        const response = await axios.get('http://localhost:2000/getTableManger', {
            headers: {
                Authorization: 'Bearer ' + token
            }
        });
        setValues(response.data)
        console.log(response.data)
    }

    const handleOpenModal = (id) => {
        setOpenModal(true);
        console.log('Id :' + id)
        setIdTable(id)
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setIdTable(null)
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValueTable({
            ...valueTable,
            [name]: value,
        });
    };

    const handle = async (e) => {
        e.preventDefault()
        let errors = {};
        if (!valueTable.nom_client) {
            errors.nom_client = 'Nom du client requis';
        }
        if (!valueTable.numero) {
            errors.numero = 'Numero du client requis';
        }
        setErrorTable(errors)
        if (Object.keys(errors).length === 0) {
            const response = await axios.put('http://localhost:2000/setTableManger/' + idTable, valueTable, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            const { Message } = response.data
            console.log(Message)
            if (Message === 'Ok') {
                getTableManger()
                toast("Ajouté avec succès !", {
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
                setOpenModal(false)
            }
        }
    }

    const exit = () => {
        if (valueTable.nom_client || valueTable.numero) {
            setValueTable(valueTable.nom_client, '')
            setValueTable(valueTable.numero, '')
            setOpenModal(false)
        }
        setOpenModal(false)
    }

    const [openModal1, setOpenModal1] = useState(false);
    const [selectedAdminId, setSelectedAdminId] = useState(null);

    const handleOpenModal1 = (id) => {
        setOpenModal1(true);
        console.log('Id :' + id)
        setIdTable(id)
    };

    const handleCloseModal1 = () => {
        setOpenModal1(false);
        setIdTable(null)
    };

    const updateTable = async () => {
        const response = await axios.put('http://localhost:2000/setOldTableManger/' + idTable, null, {
            headers: {
                Authorization: 'Bearer ' + token
            }
        })
        const { Message } = response.data
        console.log(Message)
        if (Message === 'Ok') {
            getTableManger()
            toast("Supprimé avec succès !", {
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
            setOpenModal1(false)
        }
    }

    useEffect(() => {
        getTableManger()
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
                        <b>Commmande sur place</b>
                        <br /><br />
                        <div className='container'>
                            <div className="row row-cols-1 row-cols-md-3 g-4">
                                {
                                    values.map((val) => {
                                        return <>
                                            <div className="col ">
                                                <div className="card" style={{ backgroundColor: '#000' }}>
                                                    <div className="card-body" style={{ color: 'white' }}>
                                                        <div className="card-title" style={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center'
                                                        }}>
                                                            <h5>
                                                                <b>Table n° {val.id_table_manger}</b>
                                                            </h5>
                                                            {
                                                                val.nom_client ?
                                                                    <IconButton
                                                                        variant='contained'
                                                                        style={{
                                                                            color: 'white',
                                                                            backgroundColor: 'red',
                                                                        }}
                                                                        onClick={() => handleOpenModal1(val.id_table_manger)}
                                                                    >
                                                                        <DeleteIcon />
                                                                    </IconButton>
                                                                    :
                                                                    <IconButton
                                                                        variant='contained'
                                                                        style={{
                                                                            backgroundColor: 'green',
                                                                            color: 'white'
                                                                        }}
                                                                        onClick={() => handleOpenModal(val.id_table_manger)}
                                                                    >
                                                                        <AddIcon />
                                                                    </IconButton>
                                                            }
                                                        </div>
                                                        <p className="card-text">Nombre de place : {val.nombre_place}
                                                        </p>
                                                        <p className="card-text">
                                                            {val.nom_client === null ? 'Pas de client' : "Nom : " + val.nom_client}
                                                        </p>
                                                        <div className='d-flex justify-content-between  align-items-center'
                                                        >
                                                            <br /><br /><br />
                                                            {
                                                                val.nom_client !== null ?
                                                                    <>
                                                                        <div>
                                                                            <div style={{ fontSize: '15px' }}>
                                                                                {
                                                                                    val.table_commands && val.table_commands.length > 0 ?
                                                                                        (
                                                                                            val.table_commands[0].nbr_commande_attente !== null ?
                                                                                                (
                                                                                                    val.table_commands[0].nbr_commande_attente === 0 ?
                                                                                                        <h7 style={{ color: 'green' }}>
                                                                                                            Statut : Arrivé
                                                                                                        </h7> :
                                                                                                        <div >
                                                                                                            <h7 style={{ color: 'red', fontSize: '35px', paddingRight: '5px' }}>{val.table_commands[0].nbr_commande_attente}</h7> commande en attente
                                                                                                        </div>
                                                                                                ) :
                                                                                                (
                                                                                                    !(val.table_commands && val.table_commands.length > 0) ?
                                                                                                        <h7 style={{ color: 'green' }}>
                                                                                                            Statut : Arrivé
                                                                                                        </h7> : ""
                                                                                                )
                                                                                        ) :
                                                                                        (
                                                                                            <h7 style={{ color: 'gray' }}>
                                                                                                <h7 style={{ color: 'red', fontSize: '35px', paddingRight: '5px' }}>0</h7> commande en attente
                                                                                            </h7>
                                                                                        )
                                                                                }
                                                                            </div>
                                                                        </div>
                                                                        <Button variant='contained' style={{
                                                                            color: 'white',
                                                                            backgroundColor: '#000B64',
                                                                            paddingRight: '10px',
                                                                            paddingLeft: '10px',
                                                                            paddingTop: '10px',
                                                                            paddingBottom: '10px',
                                                                            borderRadius: '5px'
                                                                        }}>
                                                                            <Link
                                                                                style={{ textDecoration: 'none', color: 'white', }}
                                                                                to={'/commande/commande-sur-place/ajout/' + val.id_table_manger}
                                                                            >
                                                                                Commande
                                                                            </Link>
                                                                        </Button>
                                                                    </> : ""
                                                            }
                                                        </div>
                                                    </div>
                                                </div>
                                            </div >
                                        </>
                                    })
                                }
                            </div>
                            <br /><br /><br /><br />
                        </div>
                    </main>
                </div >
            </div >
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Ajouter juste le nom de client dans la table N°{idTable}</DialogTitle>
                <DialogContent style={{ paddingTop: '15px' }}>
                    <input
                        type='text'
                        className="form-control"
                        id="nom_client"
                        name="nom_client"
                        aria-describedby="nom_client"
                        required
                        placeholder='Nom'
                        value={valueTable.nom_client}
                        onChange={handleChange}

                    />
                    {
                        errorTable.nom_client && <div className="erreur" style={{
                            paddingLeft: '10px',
                            color: 'red',
                            paddingTop: '5px',
                            outline: 'none',
                            borderColor: 'red'
                        }}>
                            <b>{errorTable.nom_client}</b>
                        </div>
                    }
                    <br />
                    <input
                        type='text'
                        className="form-control"
                        id="numero"
                        name="numero"
                        aria-describedby="numero"
                        required
                        placeholder='Numero de telephone'
                        value={valueTable.numero}
                        onChange={handleChange}

                    />
                    {
                        errorTable.numero && <div className="erreur" style={{
                            paddingLeft: '10px',
                            color: 'red',
                            paddingTop: '5px',
                            outline: 'none',
                            borderColor: 'red'
                        }}>
                            <b>{errorTable.numero}</b>
                        </div>
                    }
                    <br />
                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                        <Button
                            color='primary'
                            style={{ width: '40%', backgroundColor: 'red', height: '35px', color: 'white', borderRadius: '5px' }}
                            onClick={exit}
                        >
                            Annuler
                        </Button>
                        <Button
                            color='primary'
                            style={{ width: '40%', backgroundColor: 'blueviolet', height: '35px', color: 'white', borderRadius: '5px' }}
                            onClick={handle}
                        >
                            Suivant
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
            <Dialog open={openModal1} onClose={handleCloseModal1}>
                <DialogTitle>Confirmation de suppression</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir supprimer cet client ?
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseModal1} color="primary">
                        Non
                    </Button>
                    <Button onClick={updateTable} color="secondary">
                        Oui
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}
export default CommandeSurPlace