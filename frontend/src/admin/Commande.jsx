import { useEffect } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation } from "react-router-dom"
const Commande = () => {
    const location = useLocation()
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    useEffect(() => {
        if(localStorage.getItem('token') === 'null'){
            window.location.href = '/login'
        }
    },[])
    return (
        <>
            <div>
                <Header />
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/commande"} style={{ height: '15px' }}><a><b>Commande</b></a></Link>
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            {/* <h1 className="h2">Vous etes dans le {pathSegment[0]}</h1> */}
                            <h5>Barre de recherche</h5>
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <div className="btn-group me-2">
                                    <button type="button" className="btn btn-outline-secondary">Ajouter</button>
                                </div>
                            </div>
                        </div>
                        <div className='container'>
                            {/* <table className="table table-striped table-hover">
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '20%' }}>Identifiant du commande</th>
                                        <th scope="col" style={{ width: '15%' }}>Nom du client</th>
                                        <th scope="col" style={{ width: '15%' }}>Nombre de nourriture</th>
                                        <th scope="col" style={{ width: '15%' }}>Prix à payer</th>
                                        <th scope='col' colSpan={2} style={{ width: '30%', textAlign: 'center' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">1</th>
                                        <td>Mark</td>
                                        <td>Otto</td>
                                        <td>Otto</td>
                                        <td scope='row' style={{ textAlign: 'center' }}>
                                            <button className='btn btn-sm btn-primary' style={{ marginRight: '10px' }}>Modifier</button>
                                            <button className='btn btn-sm btn-warning'>Supprimer</button>
                                            <button className='btn btn-sm btn-secondary' style={{ marginLeft: '10px' }}>Voir</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table> */}
                            
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}
export default Commande