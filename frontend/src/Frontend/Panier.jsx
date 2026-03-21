import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bounce, ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete'

import { AiOutlinePlus, AiOutlineMinus } from 'react-icons/ai'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const Panier = () => {
    const [data, setData] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [selectedCommandId, setSelectedCommandId] = useState(null);

    const handleOpenModal = (commandId) => {
        setSelectedCommandId(commandId);
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedCommandId(null);
    };

    const getCommandClientId = async () => {
        const id = localStorage.getItem('idclient');
        const response = await axios.get(`http://localhost:2000/getCommandClientId/${id}`);
        setData(response.data);
    };

    const to = (route) => {
        window.location.href = route
    }

    useEffect(() => {
        getCommandClientId();
    }, []);

    const handleDelete = async () => {
        try {
            const id = selectedCommandId
            const response = await axios.delete('http://localhost:2000/deleteCommand/' + id);
            const { Message } = response.data
            if (Message === 'Ok') {
                console.log('Succes !')
                getCommandClientId()
                handleCloseModal()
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
            }
        } catch (error) {
            console.error('Erreur de suppression :', error);
        }
    }

    const updateQuantityInDB = async (id_command, newQuantity, newTotal) => {
        try {
            await axios.post(`http://localhost:2000/updateQuantity`, { id_command, quantite: newQuantity, total: newTotal });
            toast("Quantité et total mis à jour avec succès!", {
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
            toast.error("Erreur lors de la mise à jour de la quantité et du total.");
        }
    };

    const incrementQuantity = (id_command, price) => {
        setData(prevData => {
            const newData = prevData.map(item => {
                if (item.id_command === id_command) {
                    const newQuantity = item.quantite + 1;
                    const newTotal = newQuantity * price;
                    updateQuantityInDB(id_command, newQuantity, newTotal);
                    return { ...item, quantite: newQuantity, total: newTotal };
                }
                return item;
            });
            return newData;
        });
    };

    const decrementQuantity = (id_command, price) => {
        setData(prevData => {
            const newData = prevData.map(item => {
                if (item.id_command === id_command && item.quantite > 1) {
                    const newQuantity = item.quantite - 1;
                    const newTotal = newQuantity * price;
                    updateQuantityInDB(id_command, newQuantity, newTotal);
                    return { ...item, quantite: newQuantity, total: newTotal };
                }
                return item;
            });
            return newData;
        });
    };

    const totalPayer = data.map(total => (total.total))
    const sum = totalPayer.length > 0 ? totalPayer.reduce((total, totale) => total + totale) : 0
    return (
        <>
            <div className='container'>
                <div className='container'>
                    <table>
                        <thead>
                            <tr>
                                <th scope="col" style={{ width: '10%' }}></th>
                                <th scope="col" style={{ width: '0%' }}></th>
                                <th scope="col" style={{ width: '15%' }}></th>
                                <th scope="col" style={{ width: '20%' }}></th>
                                <th scope='col' style={{ width: '20%' }}></th>
                                <th scope='col' style={{ width: '20%' }}></th>
                                <th scope="col" style={{ width: '10%' }}></th>
                                <th scope="col" style={{ width: '10%' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map(val => (
                                <tr key={val.id_command}>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>
                                        {
                                            val.nourriture.image ? (
                                                <img
                                                    src={`http://localhost:2000/${val.nourriture.image}`}
                                                    className="img-fluid"
                                                    alt={val.nourriture.nom}
                                                    style={{ cursor : 'pointer', height : '100%', width : '100%' }}
                                                    onClick={() => window.location.href=`http://localhost:2000/${val.nourriture.image}`}
                                                />
                                            ) : "Pas d'image"
                                        }
                                    </td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{!val.id_command ? "" : ""}</td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{!val.client.nom_client ? "" : ""}</td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}><b>{val.nourriture.nom}</b></td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>
                                        {/* <button onClick={() => decrementQuantity(val.id_command, val.nourriture.prix)}>-</button> */}
                                        <Button style={{ color: 'red', height: '35px', borderRadius : '8px' }} onClick={() => decrementQuantity(val.id_command, val.nourriture.prix)}><AiOutlineMinus style={{ fontSize: '25px', color: 'red' }} /></Button>
                                        <b style={{ marginRight : '10px', marginLeft : '10px', fontSize : '20px' }}>{val.quantite}</b>
                                        {/* <button onClick={() => incrementQuantity(val.id_command, val.nourriture.prix)}>+</button> */}
                                        <Button style={{ color: 'blue', height: '35px', borderRadius : '8px' }} onClick={() => incrementQuantity(val.id_command, val.nourriture.prix)}><AiOutlinePlus style={{ fontSize: '25px', color: 'blue' }} /></Button>
                                    </td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}><b>{val.total + ' Ar'}</b></td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>{!val.date ? "" : ""}</td>
                                    <td scope="row" style={{ paddingTop: '16px', backgroundColor: 'transparent' }}>
                                        <IconButton
                                            variant='contained'
                                            onClick={() => handleOpenModal(val.id_command)}
                                        >
                                            <DeleteIcon style={{
                                                width: '20px',
                                                color: 'red',
                                                height: '20px'
                                            }} />
                                        </IconButton>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <Button color='primary' onClick={() => to('/client')}>TO</Button>
                    {'Total : ' + sum}
                    <div style={{ 
                        justifyContent : 'center',
                        textAlign : 'center'
                     }}>
                        <Button color='secondary' style={{ padding : '15px 15px 15px 15px', borderRadius : '15px' }}>Commander</Button>
                    </div>
                </div>
                <ToastContainer />
            </div>
            <Dialog open={openModal} onClose={handleCloseModal}>
                <DialogTitle>Confirmation de suppression</DialogTitle>
                <DialogContent>
                    Êtes-vous sûr de vouloir de le supprimer dans le panier ?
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

export default Panier;