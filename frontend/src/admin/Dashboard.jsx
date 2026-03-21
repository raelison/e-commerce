import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, redirect, useLocation } from "react-router-dom"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import axios from 'axios'
const Dashboard = () => {
    const [nbrCommandPlaceEnvoye, setNbrCommandPlaceEnvoye] = useState(0)
    const [nbrCommandPlaceNEnvoye, setNbrCommandPlaceNEnvoye] = useState(0)
    const [clientSurPlace, setClientSurPlace] = useState([])
    const getNbrCommandPlaceSend = async () => {
        const response = axios.get('http://localhost:2000/getNumCommandSuPlaceEnvoye')
        setNbrCommandPlaceEnvoye((await response).data.nbr)
    }

    const getNbrCommandPlaceNSend = async () => {
        const response = axios.get('http://localhost:2000/getNumCommandSuPlaceNEnvoye')
        setNbrCommandPlaceNEnvoye((await response).data.nbr)
    }


    const [nbrCommandDomicileEnvoye, setNbrCommandDomicileEnvoye] = useState(0)
    const [nbrCommandDomicileNEnvoye, setNbrCommandDomicileNEnvoye] = useState(0)
    const getNbrCommandDoSend = async () => {
        const response = axios.get('http://localhost:2000/getNumCommandDoEnvoye')
        setNbrCommandDomicileEnvoye((await response).data.nbr)
    }
    const getNbrCommandDoNSend = async () => {
        const response = axios.get('http://localhost:2000/getNumCommandDoNEnvoye')
        setNbrCommandDomicileNEnvoye((await response).data.nbr)
    }

    const getClientSurPlace = async () => {
        const response = axios.get('http://localhost:2000/getTableMangerClient')
        setClientSurPlace((await response).data)
    }


    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    useEffect(() => {
        getNbrCommandPlaceSend()
        getNbrCommandPlaceNSend()
        getNbrCommandDoSend()
        getNbrCommandDoNSend()
        getClientSurPlace()
    }, [])

    return (

        <>
            <div>
                <Header />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 pb-4"><br />
                        <Link to={"/dashboard"} style={{ height: '15px' }}><a><b>Tableau de bord</b></a></Link>
                        <br /><br />
                        <div className='container'>
                            <div className="row row-cols-1 row-cols-md-2 g-4" style={{ height: '180px' }}>
                                <div className="col">
                                    <div className="card h-100" style={{ backgroundColor : 'whitesmoke' }}>
                                        <div className="card-header" style={{ backgroundColor : 'white' }}><b>Commmande sur place</b></div>
                                        <div className="card-body">
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-around',
                                                    textAlign: 'center'
                                                }}
                                            >
                                                <div>
                                                    <h1 className="card-title" style={{ color : 'green' }}>{nbrCommandPlaceEnvoye === 0 ? 0 : nbrCommandPlaceEnvoye}</h1>
                                                    <p className="card-text" style={{ fontSize : '20px' }}><b>Envoyé</b></p>
                                                </div>
                                                <div>
                                                    <h1 className="card-title" style={{ color : 'red' }}>{nbrCommandPlaceNEnvoye === 0 ? 0 : nbrCommandPlaceNEnvoye}</h1>
                                                    <p className="card-text" style={{ fontSize : '20px' }}><b>En attente</b></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card h-100" style={{ backgroundColor : 'whitesmoke' }}>
                                        <div className="card-header" style={{ backgroundColor : 'white' }}><b>Commande à domicile</b></div>
                                        <div className="card-body">
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-around',
                                                    textAlign: 'center'
                                                }}
                                            >
                                                <div>
                                                    <h1 className="card-title" style={{ color : 'green' }}>{nbrCommandDomicileEnvoye === 0 ? 0 : nbrCommandDomicileEnvoye}</h1>
                                                    <p className="card-text" style={{ fontSize : '20px' }}><b>Livré</b></p>
                                                </div>
                                                <div>
                                                    <h1 className="card-title" style={{ color : 'red' }}>{nbrCommandDomicileNEnvoye === 0 ? 0 : nbrCommandDomicileNEnvoye}</h1>
                                                    <p className="card-text" style={{ fontSize : '20px' }}><b>En cours</b></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='container pt-4'>
                                <h4>Liste des clients dans le restaurant</h4>
                                <div className='container'>
                                    <table className='table table-striped table-hover' style={{ textAlign: 'center' }}>
                                        <thead>
                                            <tr>
                                                <th scope="col" style={{ width: '15%' }}>Nom du client</th>
                                                <th scope="col" style={{ width: '15%' }}>N° de table</th>
                                                <th scope="col" style={{ width: '20%' }}>Telephone</th>
                                                <th scope='col' style={{ width: '20%' }}>Commande en attente</th>
                                                <th scope='col' style={{ width: '20%' }}>Nombre de commande</th>
                                                <th scope="col" style={{ width: '10%' }}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                clientSurPlace.map((val) => {
                                                    return (
                                                        <>
                                                            <tr key={val.id_table_manger}>
                                                                <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.nom_client}</th>
                                                                <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.id_table_manger}</th>
                                                                <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.numero}</th>
                                                                <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>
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
                                                                                                <h5 style={{ color: 'red', paddingRight: '5px' }}>{val.table_commands[0].nbr_commande_attente}</h5>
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
                                                                                    <div >
                                                                                        <h5 style={{ color: 'red', paddingRight: '5px' }}>0</h5>
                                                                                    </div>
                                                                                </h7>
                                                                            )
                                                                    }
                                                                </th>
                                                                <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}><h5 style={{ color: 'red', paddingRight: '5px' }}>{val.nbr_commande}</h5></th>
                                                                <th scope="row" style={{ paddingBottom: '10px', backgroundColor: 'transparent' }}><Link to={'/commande/commande-sur-place/voir/' + val.id_table_manger} scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}><Button variant='contained' color='primary'>VOIR</Button></Link></th>
                                                            </tr>
                                                        </>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            {/* <div className='container pt-4'>
                                <h4>Liste des clients qui ont commandé en ligne</h4>
                                <div className='container'>
                                    <table className='table table-striped table-hover' style={{ textAlign: 'center' }}>
                                        <thead>
                                            <tr>
                                                <th scope="col" style={{ width: '15%' }}>Nom du client</th>
                                                <th scope="col" style={{ width: '20%' }}>Telephone</th>
                                                <th scope="col" style={{ width: '20%' }}>Lieu livraison</th>
                                                <th scope="col" style={{ width: '20%' }}>Date livraison</th>
                                                <th scope="col" style={{ width: '10%' }}>Voir</th>
                                            </tr>
                                        </thead>
                                        <tbody >
                                            {
                                                // clientSurPlace.map((val) => {
                                                //     return(
                                                //         <>
                                                //             <tr key={val.id_table_manger} >
                                                //             <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.nom_client}</th>
                                                //             <th scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{val.numero}</th>
                                                //             <th scope="row" style={{ paddingBottom: '10px', backgroundColor: 'transparent' }}><Link to={'/commande/commande-sur-place/voir/'+val.id_table_manger} scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}><Button variant='contained' color='primary'>VOIR</Button></Link></th>
                                                //             </tr>
                                                //         </>
                                                //     )
                                                // })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div> */}
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}

export default Dashboard