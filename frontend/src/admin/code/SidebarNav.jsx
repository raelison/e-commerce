import { useState } from 'react'
import { Link, useLocation, useParams } from "react-router-dom"

import HomeIcone from '@material-ui/icons/Home'

import { ExitToApp, Fastfood, LocalShipping, TableChart } from "@material-ui/icons";
import { Button } from '@mui/material';
import { LocalDining } from "@material-ui/icons";
import { ShoppingBasket } from "@material-ui/icons";
import { Restaurant } from "@material-ui/icons";
import { Settings } from "@material-ui/icons";
import BuildIcon from "@material-ui/icons/Build"

//Modal
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import './dashboard.css'
const SidebarNav = () => {

    const [test, setTest] = useState(true)

    const [openModal, setOpenModal] = useState(false);
    const handleOpenModal = () => {
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    const { idNourriture, idCategorie, idTable, idGerer, id, idDomicile } = useParams()
    const location = useLocation()

    const iconStyle = {
        width: '40px',
        height: '25px',
        paddingRight: '10px'
    }

    const deconnecter = () => {
        localStorage.setItem('token', null)
        window.location.href = '/login'
    }

    return (
        <>
            <div className="row">
                <nav id="sidebarMenu" className=" col-lg-2 bg-light shadow d-md-block sidebar">
                    <div className="position-sticky ">
                        <div>
                            <h6 style={{ textAlign: 'center' }}>Admin</h6>
                            <hr />
                        </div>
                        <ul className="list-unstyled ps-0">

                            <li
                                style={{
                                    paddingBottom: '10px'
                                }}
                            >
                                {/* {
                                    location.pathname === '/dashboard' ?
                                        <Link to={"/dashboard"}
                                            style={{ textDecoration: 'none' }}
                                        >
                                            <div className="btn_home rounded "
                                                style={{
                                                    backgroundColor: 'black',
                                                    textDecoration: 'none',
                                                    color: 'white',
                                                    fontSize: '15px',
                                                    width: '100%',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                    paddingLeft: '10px',
                                                }}>
                                                <b className="tb"><HomeIcone style={iconStyle} />Tableau de bord</b>
                                            </div>
                                        </Link> :
                                        <Link to={"/dashboard"} style={{ textDecoration: 'none' }}>
                                            <div className="btn_home rounded "
                                                style={{
                                                    textDecoration: 'none',
                                                    color: 'black',
                                                    fontSize: '15px',
                                                    width: '100%',
                                                    paddingLeft: '10px',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                }}>
                                                <b className="tb"><HomeIcone style={iconStyle} />Tableau de bord</b>
                                            </div>
                                        </Link>
                                }
                            </li>
                            <li className="mb-1" style={{
                                paddingBottom: '10px'
                            }}
                            > */}
                                {
                                    (
                                        location.pathname === '/materiel-electrique/materiel-electrique-ajout' ||
                                        location.pathname === '/materiel-electrique' ||
                                        location.pathname === '/materiel-electrique/materiel-electrique-modification/' + idNourriture ||
                                        location.pathname === '/materiel-electrique/materiel-electrique-detail/' + idNourriture
                                    ) ?
                                        <Link to={"/materiel-electrique"} style={{ textDecoration: 'none' }}>
                                            <div className="btn_home rounded "
                                                style={{
                                                    backgroundColor: 'black',
                                                    textDecoration: 'none',
                                                    color: 'white',
                                                    fontSize: '12px',
                                                    width: '100%',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                    paddingLeft: '10px',
                                                }}>
                                                <b className="tb">
                                                <BuildIcon style={iconStyle} />Outil electrique
                                                    </b>
                                            </div>
                                        </Link> :
                                        <Link to={"/materiel-electrique"} style={{ textDecoration: 'none' }} >
                                            <div className="btn_home rounded "
                                                style={{
                                                    textDecoration: 'none',
                                                    color: 'black',
                                                    fontSize: '12px',
                                                    width: '100%',
                                                    paddingLeft: '10px',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                }}>
                                                    <b className="tb">
                                                <BuildIcon style={iconStyle} />Outil electrique
                                                    </b>
                                            </div>
                                        </Link>
                                }
                            </li>

                            <li className="mb-1" style={{
                                paddingBottom: '10px'
                            }}
                            >
                                {
                                    (
                                        location.pathname === '/categorie' ||
                                        location.pathname === '/categorie/categorie-ajout' ||
                                        location.pathname === '/categorie/categorie-modification/' + idCategorie
                                    ) ?
                                        <Link to={"/categorie"} style={{ textDecoration: 'none' }}>
                                            <div className="btn_home rounded "
                                                style={{
                                                    backgroundColor: 'black',
                                                    textDecoration: 'none',
                                                    color: 'white',
                                                    fontSize: '12px',
                                                    width: '100%',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                    paddingLeft: '10px',
                                                }}>
                                                <b className="tb"><Fastfood style={iconStyle} />Catégorie</b>
                                            </div>
                                        </Link> :
                                        <Link to={"/categorie"} style={{ textDecoration: 'none' }} >
                                            <div className="btn_home rounded "
                                                style={{
                                                    textDecoration: 'none',
                                                    color: 'black',
                                                    fontSize: '12px',
                                                    width: '100%',
                                                    paddingLeft: '10px',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                }}>
                                                <b className="tb"><Fastfood style={iconStyle} />Catégorie</b>
                                            </div>
                                        </Link>
                                }
                            </li>

                            <li className="mb-1" style={{
                                // paddingBottom: '10px'
                            }}
                            >
                                {/* {
                                    (
                                        location.pathname === '/table' ||
                                        location.pathname === '/table/table-ajout' ||
                                        location.pathname === '/table/table-modification/' + idTable
                                    ) ?
                                        <Link to={"/table"} style={{ textDecoration: 'none' }} >
                                            <div className="btn_home rounded "
                                                style={{
                                                    backgroundColor: 'black',
                                                    textDecoration: 'none',
                                                    color: 'white',
                                                    fontSize: '15px',
                                                    width: '100%',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                    paddingLeft: '10px',
                                                }}>
                                                <b className="tb"><TableChart style={iconStyle} />Table à manger</b>
                                            </div>
                                        </Link> :
                                        <Link to={"/table"} style={{ textDecoration: 'none' }} >
                                            <div className="btn_home rounded "
                                                style={{
                                                    textDecoration: 'none',
                                                    color: 'black',
                                                    fontSize: '15px',
                                                    width: '100%',
                                                    paddingLeft: '10px',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                }}>
                                                <b className="tb"><TableChart style={iconStyle} />Table à manger</b>
                                            </div>
                                        </Link>
                                } */}
                            </li>

                            <li className="mb-1">
                                {
                                    (
                                        // location.pathname !== '/commande' ||
                                        // location.pathname !== '/commande/commande-sur-place' ||
                                        // location.pathname !== '/commande/commande-sur-place/ajout/' + id ||
                                        // location.pathname !== '/commande/commande-sur-place/modification/' + id ||
                                        // location.pathname !== '/commande/commande-sur-place/voir/' + id
                                        test
                                    ) ?
                                        (
                                            <div>
                                                {/* <Link data-bs-toggle="collapse" data-bs-target="#home-collapse1" style={{ textDecoration: 'none' }} >
                                                    <div className="btn_home rounded "
                                                        style={{
                                                            textDecoration: 'none',
                                                            color: 'black',
                                                            fontSize: '15px',
                                                            width: '100%',
                                                            paddingTop: '15px',
                                                            paddingBottom: '15px',
                                                            paddingLeft: '10px',
                                                        }}>
                                                        <b className="tb"><ShoppingBasket style={iconStyle} />Commande</b>
                                                    </div>
                                                </Link> */}

                                                {/* Commande à domicile */}
                                                <div style={{
                                                    // marginTop: '10px'
                                                }}>
                                                    {
                                                        location.pathname === '/commande/commande-a-domicile' ||
                                                        location.pathname === '/commande/commande-a-domicile/'+idDomicile
                                                        ?
                                                            <>
                                                                <div className="collapse show" id="home-collapse1" style={{}} >
                                                                    <Link id="home-collapse1" to={"/commande/commande-a-domicile"} style={{ textDecoration: 'none' }}>
                                                                        <div className="btn_home rounded "
                                                                            style={{
                                                                                backgroundColor: 'black',
                                                                                textDecoration: 'none',
                                                                                color: 'white',
                                                                                fontSize: '12px',
                                                                                width: '100%',
                                                                                paddingTop: '15px',
                                                                                paddingBottom: '15px',
                                                                                paddingLeft: '10px',
                                                                                left: '0'
                                                                            }}>
                                                                            <b className="tb"><LocalShipping style={iconStyle} />Commande à domicile</b>
                                                                        </div>
                                                                    </Link>
                                                                </div>
                                                            </> :
                                                            <>
                                                                <div className="collapse show" id="home-collapse1" style={{}}>
                                                                    <Link to={"/commande/commande-a-domicile"} style={{ textDecoration: 'none' }}>
                                                                        <div className="btn_home rounded "
                                                                            style={{
                                                                                textDecoration: 'none',
                                                                                color: 'black',
                                                                                fontSize: '12px',
                                                                                width: '100%',
                                                                                paddingTop: '15px',
                                                                                paddingBottom: '15px',
                                                                                paddingLeft: '10px',
                                                                            }}>
                                                                            <b className="tb"><LocalShipping style={iconStyle} />Commande à domicile</b>
                                                                        </div>
                                                                    </Link>
                                                                </div>
                                                            </>
                                                    }
                                                </div>

                                                {/* Commande à sur place à la restaurant */}
                                                {/* {
                                                    (
                                                        location.pathname === '/commande/commande-sur-place' ||
                                                        location.pathname === '/commande/commande-sur-place/ajout/' + id ||
                                                        location.pathname === '/commande/commande-sur-place/modification/' + id ||
                                                        location.pathname === '/commande/commande-sur-place/voir/' + id
                                                    ) ?
                                                        <>
                                                            <div className="collapse show" id="home-collapse1" style={{ paddingTop: '10px' }}>
                                                                <Link to={"/commande/commande-sur-place"} className="btn_home  rounded" style={{ textDecoration: 'none' }}>
                                                                    <div className="btn_home rounded "
                                                                        style={{
                                                                            backgroundColor: 'black',
                                                                            textDecoration: 'none',
                                                                            color: 'white',
                                                                            fontSize: '15px',
                                                                            width: '100%',
                                                                            paddingTop: '15px',
                                                                            paddingBottom: '15px',
                                                                            paddingLeft: '10px',
                                                                            left: '0'
                                                                        }}>
                                                                        <b className="tb"><Restaurant style={iconStyle} />Commande sur place</b>
                                                                    </div>
                                                                </Link>
                                                            </div>
                                                        </> :
                                                        <>
                                                            <div className="collapse show" id="home-collapse1" style={{ paddingTop: '10px' }}>
                                                                <Link to={"/commande/commande-sur-place"} style={{ textDecoration: 'none' }}>
                                                                    <div className="btn_home rounded "
                                                                        style={{
                                                                            textDecoration: 'none',
                                                                            color: 'black',
                                                                            fontSize: '15px',
                                                                            width: '100%',
                                                                            paddingTop: '15px',
                                                                            paddingBottom: '15px',
                                                                            paddingLeft: '10px',
                                                                        }}>
                                                                        <b className="tb"><Restaurant style={iconStyle} />Commande sur place</b>
                                                                    </div>
                                                                </Link>
                                                            </div>
                                                        </>
                                                } */}
                                            </div>
                                        ) :
                                        (
                                            <Link style={{
                                                textDecoration: 'none'
                                            }}>
                                                <div className="btn_home align-items-center rounded "
                                                    style={{
                                                        textDecoration: 'none',
                                                        color: 'black',
                                                        fontSize: '12px',
                                                        width: '100%',
                                                        paddingLeft: '10px',
                                                        paddingTop: '15px',
                                                        paddingBottom: '15px',
                                                        paddingRight: '93px',
                                                    }}>
                                                    <b className="tb"><ShoppingBasket style={iconStyle} />Commande</b>
                                                </div>
                                            </Link>
                                        )
                                }
                            </li>
                            <hr />
                            <li className="mb-1" style={{
                                width: '100%'
                            }}>
                                {
                                    (
                                        location.pathname === '/gerer' ||
                                        location.pathname === '/gerer/gerer-ajout' ||
                                        location.pathname === '/gerer/gerer-modification/' + idGerer
                                    ) ?
                                        <Link to={"/gerer"} style={{
                                            textDecoration: 'none'
                                        }}
                                        >
                                            <div className="btn_home rounded "
                                                style={{
                                                    backgroundColor: 'black',
                                                    textDecoration: 'none',
                                                    color: 'white',
                                                    fontSize: '12px',
                                                    width: '100%',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                    paddingLeft: '10px',
                                                }}>
                                                <b className="tb"><Settings style={iconStyle} />Gerer votre compte</b>
                                            </div>
                                        </Link> :
                                        <Link to={"/gerer"} style={{
                                            textDecoration: 'none'
                                        }}
                                        >
                                            <div className="btn_home rounded "
                                                style={{
                                                    textDecoration: 'none',
                                                    borderStyle: 'none',
                                                    color: 'black',
                                                    fontSize: '12px',
                                                    width: '100%',
                                                    paddingTop: '15px',
                                                    paddingBottom: '15px',
                                                    paddingLeft: '10px',
                                                }}
                                            >
                                                <b className="tb"><Settings style={iconStyle} />Gerer votre compte</b>
                                            </div>
                                        </Link>
                                }
                            </li>
                            <br />
                            <li className="mb-1">
                                <Button variant='contained' className='btn_deco'
                                    style={{
                                        textDecoration: 'none',
                                        color: 'white',
                                        fontSize: '12px',
                                        width: '100%',
                                        paddingTop: '13px',
                                        paddingBottom: '13px',
                                    }}
                                    onClick={handleOpenModal}
                                >
                                    <b className="tb" style={{
                                        textAlign: 'center'
                                    }}>
                                        <ExitToApp style={iconStyle} /><b>Se deconnecter</b>
                                    </b>
                                </Button>
                            </li>

                        </ul>
                    </div>
                </nav>
            </div>
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Confirmation de deconnection</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir se deconnecter ?
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseModal} color="primary">
                        Non
                    </Button>
                    <Button onClick={deconnecter} color="secondary">
                        Oui
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}
export default SidebarNav