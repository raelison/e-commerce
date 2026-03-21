/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
// eslint-disable-next-line no-unused-vars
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
    const [data, setData] = useState([])
    const [dataClient, setDataClient] = useState([]);
    const getCommandALivre = async () => {
        const response = await axios.get('http://localhost:2000/getCommandALivre')
        setData(response.data)
    }
    const getClient = async () => {
        const response = await axios.get(`http://localhost:2000/getClient`);
        console.log(response.data)
        setDataClient(response.data);
    }
    useEffect(() => {
        getCommandALivre()
        getClient()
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
                        <b>Commande à domicile</b>
                        <br /><br />
                        <div className='container'>
                            <h4>Voici la liste des commandes à liver</h4>
                            <div className='container pt-4'>
                                <h4>Liste des clients qui ont commandé en ligne</h4>
                                <div className='container'>
                                    <table className='table table-striped table-hover'>
                                        <thead>
                                            <tr>
                                                <th>Id</th>
                                                <th>Nom</th>
                                                <th>Email</th>
                                                <th>Voir</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                dataClient.map((val) => {
                                                    return (
                                                        <>
                                                            <tr key={val.id_client}>
                                                                <td>{val.id_client}</td>
                                                                <td>{val.nom_client}</td>
                                                                <td>{val.email}</td>
                                                                <th scope="row" style={{ paddingBottom: '10px', backgroundColor: 'transparent' }}><Link to={'/commande/commande-a-domicile/'+val.id_client} scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}><Button variant='contained' color='primary'>VOIR</Button></Link></th>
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