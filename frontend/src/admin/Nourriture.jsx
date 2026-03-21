import { useState, useEffect } from 'react';
import Header from './code/Header';
import SidebarNav from './code/SidebarNav';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit';
import DeleteIcon from '@material-ui/icons/Delete';
import AddIcon from '@material-ui/icons/Add';
import VisibilityIcon from '@material-ui/icons/Visibility';


import { Bounce, ToastContainer, toast } from 'react-toastify'

// Modal
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const Nourriture = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [openModal, setOpenModal] = useState(false);
    const location = useLocation();
    const [product, setProduct] = useState([]);
    const [search, setSearch] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const token = localStorage.getItem('token');

    const [category, setCategory] = useState([])

    const getAllProduct = async () => {
        try {
            const response = await axios.get('http://localhost:2000/getProduct', {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            setProduct(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const searchProduct = async () => {
        try {
            const response = await axios.get('http://localhost:2000/searchProductByName/' + search, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            setSearchResults(response.data);
            console.log(response.data)
        } catch (error) {
            console.log(error);
        }
    };


    const [mod, setMod] = useState('Mode table')

    useEffect(() => {
        getAllProduct();
        getCategory()
    }, []);

    useEffect(() => {
        if (search.trim() !== '') {
            searchProduct();
        } else {
            setSearchResults([]);
        }
    }, [search]);

    const handleDelete = async () => {
        try {
            await axios.delete('http://localhost:2000/deleteProduct/' + selectedProduct, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            });
            getAllProduct();
            handleCloseModal();
            toast('Supprimé avec succès !', {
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
            });
        } catch (error) {
            console.error('Erreur de suppression :', error);
        }
    };

    const handleOpenModal = (productId) => {
        setSelectedProduct(productId);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedProduct(null);
    };

    // const handleInputChange = (e) => {
    //     const { name, value } = e.target
    //     setMod(prevState => ({
    //         ...prevState,
    //         [name]: value
    //     }))
    // }

    const handle = (e) => {
        const { value } = e.target
        setMod(value)
        console.log(mod)
    }

    const getCategory = async () => {
        try {
            const result = await axios.get('http://localhost:2000/getCategory', {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            setCategory(result.data)
            console.log(result.data)
        } catch (error) {
            console.error(error)
        }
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
                        <Link to={'/materiel-electrique'} style={{ height: '15px' }}>
                            <a>
                                <b>Outil electrique</b>
                            </a>
                        </Link>
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <div className="d-flex  align-items-center w-50">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Rechercher un outil electrique ici"
                                    style={{ width: '50%', marginRight: '10px' }}
                                    name="recherche"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <div>
                                    <select className="form-select" id="mod" name="mod" aria-label="mod"
                                        value={mod}
                                        onChange={handle}
                                    >
                                        <option value="Mode table">Mode table</option>
                                        <option value="Mode detaillé">Mode detaillé</option>
                                    </select>
                                </div>
                            </div>
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <Link to={'/materiel-electrique/materiel-electrique-ajout'}>
                                    <IconButton
                                        variant="contained"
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
                        <div className='container'>
                            <div className="mb-3">
                                <select className="form-select" id="idcategorie" name="idcategorie" aria-label="idcategorie">
                                    <option>Voici les categorie</option>
                                    {category.map((val) => (
                                        <option key={val.id} value={val.id} style={{ height: '50px' }}>{val.categorie}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        {

                            mod === 'Mode table' ?
                                <>
                                    <div className="container">
                                        <table className="table table-striped table-hover">
                                            <thead>
                                                <tr>
                                                    <th scope="col" style={{ width: '20%' }}><i>#</i></th>
                                                    <th scope="col" style={{ width: '15%' }}>Nom</th>
                                                    <th scope="col" style={{ width: '20%' }}>Categorie</th>
                                                    <th scope="col" style={{ width: '15%' }}>Prix</th>
                                                    <th scope="col" style={{ width: '15%' }}>Image</th>
                                                    <th scope='col' colSpan={2} style={{ width: '30%', textAlign: 'center' }}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    searchResults.length > 0
                                                    ? searchResults.map((val) => (
                                                        <>
                                                            <tr key={val.id_product}>
                                                                <th scope="row" style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.id_product}</th>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.nom}</td>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.category.categorie}</td>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.prix}</td>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>
                                                                    {val.image ? "Oui" : "Non"}
                                                                </td>
                                                                <td scope='row' style={{ textAlign: 'center', backgroundColor: 'transparent' }}>
                                                                    <Link
                                                                        to={'/nourriture/nourriture-modification/' + val.id_product}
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
                                                                    <IconButton
                                                                        variant='contained'
                                                                        onClick={() => handleOpenModal(val.id_product)}
                                                                        style={{ marginRight: '10px' }}
                                                                    >
                                                                        <DeleteIcon style={{
                                                                            width: '20px',
                                                                            color: 'red',
                                                                            height: '20px'
                                                                        }} />
                                                                    </IconButton>
                                                                    <Link
                                                                        to={'/nourriture/nourriture-detail/' + val.id_product}
                                                                    >
                                                                        <IconButton
                                                                            variant='contained'
                                                                            aria-label='Modifier'
                                                                        >
                                                                            <VisibilityIcon style={{
                                                                                width: '20px',
                                                                                height: '20px'
                                                                            }} />
                                                                        </IconButton>
                                                                    </Link>
                                                                </td>
                                                            </tr>
                                                        </> )) : 
                                                            product.map((val) => {
                                                                return <>
                                                                    <tr key={val.id_product}>
                                                                <th scope="row" style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.id_product}</th>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.nom}</td>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.category.categorie}</td>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>{val.prix}</td>
                                                                <td style={{ backgroundColor: 'transparent', paddingTop: '16px' }}>
                                                                    {val.image ? "Oui" : "Non"}
                                                                </td>
                                                                <td scope='row' style={{ textAlign: 'center', backgroundColor: 'transparent' }}>
                                                                    <Link
                                                                        to={'/nourriture/nourriture-modification/' + val.id_product}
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
                                                                    <IconButton
                                                                        variant='contained'
                                                                        onClick={() => handleOpenModal(val.id_product)}
                                                                        style={{ marginRight: '10px' }}
                                                                    >
                                                                        <DeleteIcon style={{
                                                                            width: '20px',
                                                                            color: 'red',
                                                                            height: '20px'
                                                                        }} />
                                                                    </IconButton>
                                                                    <Link
                                                                        to={'/nourriture/nourriture-detail/' + val.id_product}
                                                                    >
                                                                        <IconButton
                                                                            variant='contained'
                                                                            aria-label='Modifier'
                                                                        >
                                                                            <VisibilityIcon style={{
                                                                                width: '20px',
                                                                                height: '20px'
                                                                            }} />
                                                                        </IconButton>
                                                                    </Link>
                                                                </td>
                                                            </tr>
                                                                </>
                                                            })
                                                        }
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                                :
                                <>
                                    <div className="container">
                                        <div className="row row-cols-1 row-cols-md-4 g-4">
                                            {searchResults.length > 0
                                                ? searchResults.map((val) => (
                                                    <>
                                                        <div className="col">
                                                            <div className="card">
                                                                {
                                                                    val.image ? <img src={`http://localhost:2000/${val.image}`} className="card-img-top" alt={val.nom}
                                                                        style={{ height: '200px',
                                                                         width: '100%', 
                                                                         cursor : 'move',
                                                                         backgroundRepeat : 'no repeat',
                                                                         backgroundPosition : 'fixed'
                                                                        }}
                                                                         onClick={ () => window.location.href= `http://localhost:2000/${val.image}` }
                                                                    /> : "Pas d'image"
                                                                }
                                                                <div className="card-body">
                                                                    <h5 className="card-title"><b>Nourriture : </b>  {val.nom} </h5><br />
                                                                    <h5 className="card-title"><b>Categorie : </b> {val.category ? val.category.categorie : ""}</h5><br />
                                                                    <p className="card-text"><b>Description :</b> {val.description}</p>
                                                                    <p className="card-text"><b>Prix :</b> {val.prix} Ar</p>
                                                                    <div style={{
                                                                        display: 'flex',
                                                                        justifyContent: 'space-around',
                                                                        alignItems: 'center'
                                                                    }}>
                                                                        <Link
                                                                            to={'/nourriture/nourriture-modification/' + val.id_product}
                                                                        >
                                                                            <Button
                                                                                variant='contained'
                                                                                color='primary'
                                                                                aria-label='Modifier'
                                                                                style={{
                                                                                    width: '110px'
                                                                                }}
                                                                            >Modifier
                                                                                <EditIcon style={{
                                                                                    width: '20px',
                                                                                    height: '20px'
                                                                                }} />
                                                                            </Button>
                                                                        </Link>

                                                                        <Button
                                                                            variant='contained'
                                                                            style={{
                                                                                backgroundColor: 'red',
                                                                                width: '110px'
                                                                            }}
                                                                            onClick={() => handleOpenModal(val.id_product)}
                                                                        >
                                                                            Supprimer
                                                                            <DeleteIcon style={{
                                                                                width: '20px',
                                                                                color: 'white',
                                                                                height: '20px'
                                                                            }} />
                                                                        </Button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                ))
                                                : product.map((val) => (
                                                    <>
                                                        <div className="col">
                                                            <div className="card" style={{ width: '100%' }}>
                                                                {
                                                                    val.image ? <img src={`http://localhost:2000/${val.image}`} className="card-img-top" alt={val.nom}
                                                                        style={{ height: '200px', width: '100%' }}
                                                                    /> : "Pas d'image"
                                                                }
                                                                <div className="card-body">
                                                                    <h5 className="card-title"><b>Nom : </b> {val.nom}</h5><br />
                                                                    <h5 className="card-title"><b>Categorie : </b> {val.category ? val.category.categorie : ""}</h5><br />
                                                                    <p className="card-text"><b>Description :</b> {val.description}</p>
                                                                    <p className="card-text"><b>Prix :</b> {val.prix} Ar</p>
                                                                    <div style={{
                                                                        display: 'flex',
                                                                        justifyContent: 'space-around',
                                                                        alignItems: 'center'
                                                                    }}>
                                                                        <Link
                                                                            to={'/nourriture/nourriture-modification/' + val.id_product}
                                                                        >
                                                                            <Button
                                                                                variant='contained'
                                                                                color='primary'
                                                                                aria-label='Modifier'
                                                                                style={{
                                                                                    width: '110px'
                                                                                }}
                                                                            >Modifier
                                                                                <EditIcon style={{
                                                                                    width: '20px',
                                                                                    height: '20px'
                                                                                }} />
                                                                            </Button>
                                                                        </Link>

                                                                        <Button
                                                                            variant='contained'
                                                                            style={{
                                                                                backgroundColor: 'red',
                                                                                width: '110px'
                                                                            }}
                                                                            onClick={() => handleOpenModal(val.id_product)}
                                                                        >
                                                                            Supprimer
                                                                            <DeleteIcon style={{
                                                                                width: '20px',
                                                                                color: 'white',
                                                                                height: '20px'
                                                                            }} />
                                                                        </Button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                ))}
                                        </div>
                                    </div>
                                </>
                        }
                        <br /><br /><br />
                    </main>
                </div>
            </div>
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Confirmation de suppression</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir supprimer ce nourriture ?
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

export default Nourriture;