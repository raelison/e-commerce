import Header from './code/Header'
import SidebarNav from './code/SidebarNav'
import { Link, useLocation, useParams } from "react-router-dom"
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Button } from '@mui/material';
import { Bounce, ToastContainer, toast } from 'react-toastify'
import { IoIosArrowForward } from 'react-icons/io'

const NourritureModification = () => {
    const { idNourriture } = useParams()
    const location = useLocation()
    const token = localStorage.getItem('token')
    const [category, setCategory] = useState([])
    const [nourriture, setNourriture] = useState({
        nom: '',
        idcategorie: '',
        description: '',
        prix: '',
        image: ''
    })
    
    const [selectedimg,setSelectedimg] = useState(null)

    const fetchData = async () => {
        try {
            const result = await axios.get('http://localhost:2000/getProductById/' + idNourriture, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            setNourriture(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    const getCategory = async () => {
        try {
            const result = await axios.get('http://localhost:2000/getCategory', {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            setCategory(result.data)
        } catch (error) {
            console.error("Erreur lors de la récupération des catégories :", error)
        }
    }

    const annuler = () => {
        console.log('Annulation de la modification')
    }

    const handleImageChange = (e) => {
        const imageFile = e.target.files[0]
        setNourriture(prevState => ({
            ...prevState,
            image: imageFile
        }))
        setSelectedimg(imageFile)
    }

    useEffect(() => {
        getCategory()
        fetchData()
    }, [idNourriture])

    const handleSubmit = async (event) => {
        event.preventDefault()
        console.log('nom : '+nourriture.nom)
        console.log('desc : '+nourriture.description)
        console.log('prix : '+nourriture.prix)
        console.log('img : '+nourriture.image)
        console.log('idc : '+nourriture.idcategorie)
        try {
            const formData = new FormData()
            formData.append('nom', nourriture.nom)
            formData.append('description', nourriture.description)
            formData.append('prix', nourriture.prix)
            formData.append('idcategorie', nourriture.idcategorie)
            formData.append('image', nourriture.image)

            const response = axios.put('http://localhost:2000/updateProduct/'+idNourriture, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: 'Bearer ' + token
                }
            })
            const { Message } = (await response).data
            if (Message === 'Ok') {
                toast("Modifié avec succès !", {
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
                    window.location.href = '/nourriture';
                }, 2000)
            }
            // window.location.href = '/nourriture'
        } catch (error) {
            console.error("Erreur lors de la modification de la nourriture :", error)
        }
    }

    return (
        <>
            <div>
                <Header />
                <ToastContainer/>
                <div className="d container-fluid">
                    <SidebarNav />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                        <br />
                        <Link to={"/nourriture"} style={{ height: '15px' }}><a><b>Nourriture</b></a></Link>
                        <b style={{ height: '10px' }}> <IoIosArrowForward/> </b>
                        <b>Modification d'une nourriture</b>
                        <br /><br />
                        <div className='d-flex justify-content-center align-items-center'>
                            <div className="p-3 w-50 border bg-light sticked shadow">
                                <form onSubmit={handleSubmit}>
                                    <p style={{ textAlign: "center", fontSize: '20px' }}><b>Vous êtes en train de modifier la catégorie n°{idNourriture}</b></p>
                                    <hr />
                                    <div className="mb-3">
                                        <label htmlFor="nom" className="form-label">Nom du nourriture *</label>
                                        <input type="text" className="form-control" id="nom" name="nom" aria-describedby="nom" value={nourriture.nom} onChange={(e) => setNourriture({ ...nourriture, nom: e.target.value })} required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="form-select" className="form-label">Catégorie *</label>
                                        <select className="form-select" id="idcategorie" name="idcategorie" value={nourriture.idcategorie} onChange={(e) => setNourriture({ ...nourriture, idcategorie: e.target.value })} aria-label="Default select example">
                                            <option disabled>Voici les catégories</option>
                                            {
                                                category.map((val) => {
                                                    return <option key={val.id} value={val.id}>{val.categorie}</option>
                                                })
                                            }
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="description" className="form-label">Description et ingrédients du nourriture *</label>
                                        <textarea className="form-control" id="description" name="description" aria-label="description" value={nourriture.description} onChange={(e) => setNourriture({ ...nourriture, description: e.target.value })}></textarea>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="prix" className="form-label">Prix *</label>
                                        <div className="input-group">
                                            <input type="number" step="0.25" className="form-control" id="prix" name="prix" min={0} value={nourriture.prix} onChange={(e) => setNourriture({ ...nourriture, prix: e.target.value })} required />
                                            <span className="input-group-text">Ariary</span>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="formFile" className="form-label">Image du nourriture</label>
                                        <input className="form-control" type="file" id="formFile" name="image" 
                                            onChange={handleImageChange} />
                                        {/* { selectedimg && <p>Nom du fichier selectionné : { selectedimg }</p>} */}
                                    </div>
                                    <hr />
                                    <div className="container">
                                        <div className="d-flex justify-content-around align-items-center" style={{ paddingBottom: '10px' }}>
                                            <Button type="reset" variant='contained' style={{ width: '40%', color: 'white', backgroundColor: 'red' }} onClick={annuler}>Annuler</Button>
                                            <Button type="submit" variant='contained' color='primary' style={{ width: '40%' }}>Modifier</Button>
                                        </div>
                                        <div className="d-flex justify-content-around align-items-center">
                                            <Link to={'/nourriture'} style={{ width: '90%' }}><Button color='primary' variant='contained' style={{ width: '100%', backgroundColor: 'grey' }} >Retour</Button></Link>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </main><br /><br /><br /><br />
                </div >
            </div >
        </>
    )
}

export default NourritureModification