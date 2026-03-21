import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

import { IoIosArrowForward } from 'react-icons/io';

import axios from 'axios';

const CommandeDomicile = () => {
    const { idDomicile } = useParams()
    const [dataClient, setDataClient] = useState([]);
    const getClient = async () => {
        const response = await axios.get(`http://localhost:2000/getCommandClientId/` + idDomicile);
        console.log(response.data)
        setDataClient(response.data);
    }
    useEffect(() => {
        getClient()
    }, [idDomicile])

    const deleteCommand = async (id) => {
        const response = await axios.delete('http://localhost:2000/deleteCommand/'+id)
        alert('Supprime avec succes')
        getClient()
    }
    return (
        <>
            <div>
                <Header />
                <ToastContainer />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/commande/commande-a-domicile"} style={{ height: '15px' }}><a><b>Commande à domicile</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward /> </b>
                        <b>Voir</b>
                        <br /><br />
                        <div className='container'>
                            <h4>Voici la liste des commmandes à liver</h4>
                            <div className='container pt-4'>
                                <h4>Liste des clients qui ont commandé en ligne</h4>
                                <div className='container'>
                                    <table className='table table-striped table-hover' style={{ textAlign: 'center' }}>
                                        <thead>
                                            <tr>
                                                <th scope="col" style={{ width: '15%' }}>Image</th>
                                                <th scope="col" style={{ width: '20%' }}>Nom</th>
                                                <th scope="col" style={{ width: '20%' }}>Quantite</th>
                                                <th scope="col" style={{ width: '20%' }}>Quantite * Pu</th>
                                                <th scope="col" style={{ width: '10%' }}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody >
                                            {
                                                dataClient.map((val) => {
                                                    return (
                                                        <>
                                                            <tr key={val.id_command} >
                                                                <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>
                                                                    {
                                                                        val.nourriture.image ? (
                                                                            <img
                                                                                src={`http://localhost:2000/${val.nourriture.image}`}
                                                                                className="card-img-top"
                                                                                alt={val.nourriture.nom}
                                                                                style={{ height: '100px', width: '100px' }}
                                                                            />
                                                                        ) : "Pas d'image"
                                                                    }
                                                                </td>
                                                                <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.nourriture.nom}</td>
                                                                <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.quantite}</td>
                                                                <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.total}</td>
                                                                <td scope="row" style={{ paddingBottom: '10px', backgroundColor: 'transparent' }}><Button variant='contained' style={{ color : 'white', backgroundColor : 'red' }} onClick={() => deleteCommand(val.id_command)}>Supprimer</Button></td>
                                                            </tr>
                                                        </>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}
export default CommandeDomicile