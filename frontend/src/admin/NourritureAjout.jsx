import { useEffect, useState } from 'react'
import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation } from "react-router-dom"
import axios from 'axios'

import { Bounce, ToastContainer, toast } from 'react-toastify'
import { Button } from '@mui/material';

const NourritureAjout = () => {
    
    const location = useLocation()
    const token = localStorage.getItem('token')
    const [category, setCategory] = useState([])
    const [nourriture, setNourriture] = useState({
        nom: '',
        description: '',
        image: null,
        prix: '',
        idcategorie: ''
    })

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

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setNourriture(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    const handleImageChange = (e) => {
        const imageFile = e.target.files[0]
        setNourriture(prevState => ({
            ...prevState,
            image: imageFile
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log('IdCategorie : '+nourriture.idcategorie)
        try {
            const formData = new FormData()
            formData.append('nom', nourriture.nom)
            formData.append('description', nourriture.description)
            formData.append('prix', nourriture.prix)
            formData.append('idcategorie', nourriture.idcategorie)
            formData.append('image', nourriture.image)

            const response = await axios.post('http://localhost:2000/addProduct', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: 'Bearer ' + token
                }
            })
            const { Message } = response.data
            if (Message === 'Ok') {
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
                setTimeout(() => {
                    window.location.href = '/materiel-electrique';
                }, 2000)
            }
            window.location.href = '/materiel-electrique'
        } catch (error) {
            console.error("Erreur lors de l'ajout de la nourriture :", error)
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    return (
        <>
            <div>
                <Header />
                <ToastContainer/>
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/materiel-electrique"} style={{ height: '15px' }}><a><b>Outil electrique</b></a></Link>
                        <b style={{ height: '10px' }}> {'>'} </b>
                        <b>Ajout d'un outil electrique</b>
                        <br /><br />
                        <div className='d-flex justify-content-center align-items-center '>
                            <div className="p-3 w-50 border bg-light sticked shadow rounded">
                                <form onSubmit={handleSubmit}>
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Ajout d'un outil electrique</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom de l'outil *</label>
                                        <input type="text" className="form-control" id="nom" name="nom" value={nourriture.nom} onChange={handleInputChange} required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="form-select" className="form-label">Catégorie *</label>
                                        <select className="form-select" id="idcategorie" name="idcategorie" value={nourriture.idcategorie} onChange={handleInputChange} aria-label="idcategorie">
                                        <option selected>Voici les categorie</option>
                                            {category.map((val) => (
                                                <option  key={val.id} value={val.id}>{val.categorie}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="description" className="form-label">Description de l'outil *</label>
                                        <textarea className="form-control" id="description" name="description" value={nourriture.description} onChange={handleInputChange} aria-label="With textarea"></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="prix" className="form-label">Prix *</label>
                                        <div className="input-group">
                                            <input type="number" step="0.25" className="form-control" id="prix" name="prix" value={nourriture.prix} onChange={handleInputChange} min={0} required />
                                            <span className="input-group-text">Ariary</span>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="formFile" className="form-label">Image du materiel</label>
                                        <input className="form-control" type="file" id="formFile" name="image" onChange={handleImageChange} />
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{
                                            paddingBottom: '10px'
                                        }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color: 'white', backgroundColor: 'red' }}>Annuler</Button>
                                            <Button type="submit" variant='contained' color='primary' style={{ width: '40%' }}>Ajouter</Button>
                                        </div>
                                        <div className="d-flex justify-content-around align-items-center">
                                            <Link to={'/nourriture'} style={{ width: '90%' }}><Button color='primary' variant='contained' style={{ width: '100%', backgroundColor: 'grey' }}>Retour</Button></Link>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </main><br /><br /><br /><br />
                </div>
            </div>
        </>
    )
}

export default NourritureAjout