import { useEffect } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"
import { Bounce, ToastContainer, toast } from 'react-toastify'
import { useState } from 'react'
import axios from 'axios'

import IconButton from '@material-ui/core/IconButton';
import EditIcon from '@material-ui/icons/Edit'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/Add'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

import { IoIosArrowForward } from 'react-icons/io'

const TableAMangerModification = () => {
    const { idTable } = useParams()
    const location = useLocation()
    const token = localStorage.getItem('token')
    const pathSegment = location.pathname.split('/').filter(segment => segment !== '')
    const [values, setValues] = useState({
        type: '',
        nombre_place: ''
    });
    const [errors, setErrors] = useState({
        type: '',
        nombre_place: ''
    });
    const fetchData = async () => {
        try {
            const result = await axios.get('http://localhost:2000/getTableMangerById/' + idTable, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            setValues(result.data)
        } catch (error) {
            console.log(error)
        }
    }
    const annuler = () => {
        setValues(values.type,'')
        setValues(values.nombre_place,0)
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        let errors = {};
        if (!values.type) {
            errors.type = 'Type de table requis';
        }
        if (!values.nombre_place) {
            errors.nombre_place = 'Nombre de place du table requis';
        }
        setErrors(errors);
        if (Object.keys(errors).length === 0) {
            try {
                const result = await axios.put('http://localhost:2000/updateTableManger/'+idTable, values, {
                    headers: {
                        Authorization: 'Bearer ' + token
                    }
                });
                console.log(result)
                const { Message } = result.data
                if (Message === 'Ok') {
                    toast("Modifié avec succes !", {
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
                    setTimeout(() => {
                        window.location.href = '/table';
                    }, 2000)
                }
            } catch (error) {
                console.log(error)
            }
        }
    };

    useEffect(() => {
        fetchData()
    }, [idTable])
    return (
        <>
            <div>
                <Header />
                <ToastContainer/>
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/table"} style={{ height: '15px' }}><a><b>Table à manger</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward/> </b>
                        {/* <Link to={"/table/table-ajout"} style={{ height: '15px' }}><a><b>Modification d'une table à manger</b></a></Link> */}
                        <b>Modification d'une table à manger</b>
                        <br /><br />
                        <div className='d-flex justify-content-center align-items-center'>
                            <div className="p-3 w-50 border bg-light sticked">
                                <form method="POST">
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Vous etes en train de modifier le table n°{idTable}</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="type" className="form-label">Type de la table</label>
                                        <input type="text"
                                            className="form-control"
                                            id="type"
                                            name="type"
                                            aria-describedby="type"
                                            required
                                            value={values.type}
                                            onChange={e => {
                                                setValues({ ...values, type: e.target.value })
                                            }}
                                        />
                                        {
                                            errors.type && <div className="erreur" style={{
                                                color: 'red',
                                                paddingTop: '5px'
                                            }}>
                                                <b>{errors.type}</b>
                                            </div>
                                        }
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="nombre_place" className="form-label">Nombre de place</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="nombre_place"
                                            name="nombre_place"
                                            aria-describedby="nombre_place"
                                            required
                                            value={values.nombre_place}
                                            onChange={e => {
                                                setValues({ ...values, nombre_place: e.target.value })
                                            }}
                                        />
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{
                                            paddingBottom: '10px'
                                        }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color : 'white', backgroundColor : 'red' }} onClick={annuler}>Annuler</Button>
                                            <Button type="button" variant='contained' color='primary' style={{ width: '40%' }} onClick={handleSubmit}>Modifier</Button>
                                        </div>
                                        <div className="d-flex justify-content-around align-items-center">
                                        <Link to={'/table'}  style={{ width: '90%' }}><Button color='primary' variant='contained' style={{ width: '100%', backgroundColor : 'grey' }} >Retour</Button></Link>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}
export default TableAMangerModification