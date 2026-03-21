import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Button from '@material-ui/core/Button';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

const Client = () => {
    const [product, setProduct] = useState([]);
    const [categories, setCategories] = useState([]);
    const [val, setVal] = useState('Toutes les catégories')
    const [selectedCategory, setSelectedCategory] = useState('');
    const [quantite, setQuantite] = useState([0]);

    const getAllProduct = async () => {
        try {
            const response = await axios.get('http://localhost:2000/getProduct');
            setProduct(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const getAllCategories = async () => {
        try {
            const response = await axios.get('http://localhost:2000/getCategoryClient');
            setCategories(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const Load = () => {
        return (
            <>
                {/* <div className='col'>
                    <div className="card" aria-hidden="true" style={{ width: '320px' }}>
                        <div className='card-head' style={{ height: '200px', backgroundColor: 'grey', width: '100%' }}>
                        </div>
                        <div className="card-body">
                            <h5 className="card-title placeholder-glow">
                                <span className="placeholder col-6"></span>
                            </h5>
                            <p className="card-text placeholder-glow">
                                <span className="placeholder col-7"></span>
                                <span className="placeholder col-4"></span>
                                <span className="placeholder col-4"></span>
                                <span className="placeholder col-6"></span>
                                <span className="placeholder col-8"></span>
                            </p>
                            <a style={{ float: 'right' }} href="#" tabIndex={-1} className="btn btn-primary disabled placeholder col-6"></a>
                        </div>
                    </div>
                </div> */}
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </>
        )
    }


    const getProductsByCategory = async (categoryId) => {
        try {
            const response = await axios.get(`http://localhost:2000/getProductsByCategory/${categoryId}`);
            setProduct(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addQuantite = (id) => {
        const newQuantities = [...quantite];
        newQuantities[id] = (newQuantities[id] || 0) + 1;
        setQuantite(newQuantities);
    };

    const removeQuantite = (id) => {
        const newQuantities = [...quantite];
        newQuantities[id] = Math.max((newQuantities[id] || 0) - 1, 0);
        setQuantite(newQuantities);
    };

    const addCommand = async (idproduct, nom, prix, nom_categorie) => {
        const quantiteP = quantite[idproduct];
        const idclient = localStorage.getItem('idclient')
        const type = 'domicile'
        // console.log('Nom categorie : ' + nom_categorie)
        // console.log('Id : ' + idproduct)
        // console.log('Nom : ' + nom)
        // console.log('Prix : ' + prix)
        // console.log('Quantite : ' + quantiteP)
        // console.log('PU : ' + prix)
        // console.log('Prix * Quantite : ' + prix * quantiteP)
        // console.log('Num client : '+localStorage.getItem('idclient'))
        // console.log('Nom client : '+localStorage.getItem('nom'))
        try {
            const response = await axios.post('http://localhost:2000/addCommandLivre', { idproduct, idclient, quantiteP, type });
            const { Message } = response.data
            if (Message === 'Ok') {
                console.log('Ajouté avec succes ')
                const newQuantities = [...quantite];
                newQuantities[idproduct] = 0;
                setQuantite(newQuantities);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getAllProduct();
        getAllCategories();
    }, []);

    useEffect(() => {
        if (selectedCategory) {
            getProductsByCategory(selectedCategory);
        } else {
            getAllProduct();
        }
    }, [selectedCategory]);

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    return (
        <>
            <div className='container pt-4 pb-4'>
                <div className='row mb-4'>
                    <div className='col'>
                        {/* <select
                            className='form-select'
                            value={selectedCategory}
                            onChange={handleCategoryChange}
                        >
                            <option value=''>Toutes les catégories</option>
                            {categories.map(category => (
                                // eslint-disable-next-line react/jsx-key
                                <option value={category.id}>{category.categorie}</option>
                            ))}
                        </select> */}
                        <FormControl sx={{ minWidth: 120, maxWidth: 300 }}>
                            <Select
                                labelId='demo'
                                id='demo'
                                value={selectedCategory}
                                onChange={handleCategoryChange}
                            >
                                <MenuItem value={'Toutes les categories'} selected>{'Toutes les catégories'}</MenuItem>
                                {categories.map(category => (
                                    <MenuItem key={category.id} value={category.id}>{category.categorie}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                </div>
                {
                    product.length === 0 ?
                        <>
                            {
                                Load()
                            }
                        </> :
                        <>
                            <div className='row row-cols-1 row-cols-md-4 g-4'>
                                {
                                    product.map((val) => (
                                        <div className="col" key={val.id_product}>
                                            <div className="card">
                                                {val.image ? (
                                                    <img
                                                        src={`http://localhost:2000/${val.image}`}
                                                        className="img-fluid"
                                                        alt={val.nom}
                                                        style={{ height: '200px', width: '100%' }}
                                                        onClick={() => window.location.href = `http://localhost:2000/${val.image}`}
                                                    />
                                                ) : "Pas d'image"}
                                                <div className="card-body">
                                                    <h5 className="card-title"><b>Nourriture : </b> {val.nom}</h5>
                                                    <p className="card-text"><b>Description :</b> {val.description}</p>
                                                    <p className="card-text"><b>Prix :</b> {val.prix * (quantite[val.id_product] || 1)} Ar</p>
                                                    <div style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-around',
                                                        alignItems: 'center'
                                                    }}>
                                                        <Button style={{ color: 'red', height: '35px' }} onClick={() => removeQuantite(val.id_product)}>-</Button>
                                                        <div style={{ textAlign: 'center', color: 'black', fontSize: '20px' }}><b>{quantite[val.id_product] || 0}</b></div>
                                                        <Button style={{ color: 'blue', height: '35px' }} onClick={() => addQuantite(val.id_product)}>+</Button>
                                                        {
                                                            quantite[val.id_product] === undefined ?
                                                                <>
                                                                    <Button
                                                                        className='btn_add'
                                                                        variant='contained'
                                                                        color='primary'
                                                                        style={{ color: 'white', height: '35px', backgroundColor: '#000B64' }}
                                                                    // onClick={() => addCommand(val.id_product, val.nom, val.prix)}
                                                                    >
                                                                        Panier
                                                                    </Button>
                                                                </> :
                                                                <>
                                                                    <Button
                                                                        className='btn_add'
                                                                        variant='contained'
                                                                        color='primary'
                                                                        style={{ color: 'white', height: '35px', backgroundColor: '#000B64' }}
                                                                        onClick={() => addCommand(val.id_product, val.nom, val.prix, val.category.categorie)}
                                                                    >
                                                                        Panier
                                                                    </Button>
                                                                </>
                                                        }
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </>
                }
                <div className='container pt-4'>
                    <Link to={'/panier'}><Button variant='contained' color='primary'>Panier</Button></Link>
                </div>
            </div>
        </>
    );
}

export default Client;