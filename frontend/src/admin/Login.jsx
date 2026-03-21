// import '../index.css'
import '../App.css'
import './code/Login.css'
import { useState } from "react"
import { useEffect } from "react"
import { Link, redirect, useLocation } from "react-router-dom"
import axios from 'axios'
import { motion, useAnimation } from 'framer-motion'
import { IoIosEye, IoIosEyeOff } from 'react-icons/io'
import { Bounce, Flip, Slide, ToastContainer, Zoom, toast } from 'react-toastify'

import { Button } from '@mui/material';

const Login = () => {
    useEffect(() => {
        localStorage.setItem('token', null)
    }, [])
    const [values, setValues] = useState({
        nom_admin: '',
        mdp: null
    });
    const [errors, setErrors] = useState({
        nom_admin: '',
        mdp: '',
    });
    const [showpassword, setShowpassword] = useState(false)
    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        let errors = {};
        if (!values.nom_admin) {
            errors.nom_admin = 'Nom d\'utilisateur requis';
        }
        if (!values.mdp) {
            errors.mdp = 'Mot de passe requis';
        }
        setErrors(errors);

        if (Object.keys(errors).length === 0) {
            try {
                const result = await axios.post('http://localhost:2000/verifyAdmin', values);
                const { token } = result.data;
                if (token === null) {
                    console.log(token);
                    toast("Nom d'utilisateur ou mot de passe invalide", {
                        position: 'top-right',
                        autoClose: 2000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        type: 'error',
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: 'dark',
                        transition: Bounce
                    })
                    // Affichage d'un message d'erreur ou redirection vers la page de connexion
                } else {
                    window.localStorage.setItem('token', token);
                    console.log('Token : ' + localStorage.getItem('token'));
                    // Redirection vers le tableau de bord après une connexion réussie
                    toast('Bienvenue !', {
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
            } catch (error) {
                // console.error('Erreur lors de la connexion :', error);
                toast("Nom d'utilisateur ou mot de passe invalide", {
                    position: 'top-right',
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    type: 'error',
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: 'dark',
                    transition: Bounce
                })
                // Affichage d'un message d'erreur ou redirection vers la page de connexion
            }
        }
    };
    const tooglePassword = () => {
        setShowpassword(!showpassword)
    }
    const style = {
        border: "1px solid black",
        padding: "30px",
        fontSize: "25px",
        with: "80%",
        height: "50%",
        backgroundColor: 'black',
        borderRadius: '15%',
        color: 'white',
    }
    const [rotate, setRotate] = useState(false)
    const [move, setMove] = useState(false)
    return (
        <>
            {/* <div>
                <motion.div
                    initial={{ x : 200 }}
                    // animate={{ x: 100, scale : 1 }}
                    // transition={{ duration: 0.8 }}
                    animate = {{ x : move ? 200 : -200 }}
                    onClick={ () => {
                        setMove(!move)
                    } }
                >
                    <p style={style}>Div 1</p>
                </motion.div><br/>
                <motion.div
                    // initial={{ x: 200 }}
                    // animate={{ x: 0 }}
                    // transition={{ duration: 0.2 }}
                    animate = {{ rotate : rotate ? 360 : 0 }}
                    onClick={ () => {
                        setRotate(!rotate)
                    } }
                >
                    <p style={style}>Div 2</p>
                </motion.div>
            </div> */}
            {/* {
                    student.map((val) => {
                        return <div key={val.id}>
                            <p>{val.nom}</p>
                        </div>
                    })
                } */}
            <ToastContainer />
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'transparent',
                marginTop: '8.5%',
                marginBottom: '5%'
            }}>
                <div className=" border shadow  w-50" style={{
                    display: 'flex',
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                    paddingLeft: '0px',
                    paddingRight: '40px',
                    paddingTop: '10px',
                    paddingBottom: '15px',
                    backgroundColor: '#fff',
                    borderRadius: '10px'
                }}>
                    <div className='parent' style={{

                    }}>

                    </div>
                    <div style={{
                        width: '50%',
                        paddingLeft: '40px',
                    }}>
                        <form>
                            <p style={{ textAlign: "center", fontSize: '40px', fontWeight: '350', color: 'blue', }}><b>Login</b></p>
                            <hr />
                            <div className="mb-3">
                                <label htmlFor="nom" className="form-label">Nom d'utilisateur</label>
                                <input type="text" className="form-control input-login" id="nom_admin" name="nom_admin" aria-describedby="nom_admin"
                                    value={values.nom_admin} onChange={handleChange} required
                                />
                                {
                                    errors.nom_admin && <div className="erreur" style={{
                                        color: 'red',
                                        paddingTop: '5px',
                                        outline: 'none',
                                        borderColor: 'red'
                                    }}>
                                        <b>{errors.nom_admin}</b>
                                    </div>
                                }
                            </div>
                            <div className="mb-3" style={{
                                paddingBottom: '5px',
                                paddingTop: '5px'
                            }}>
                                <label htmlFor="mdp" className="form-label">Mot de passe</label>
                                <div className='input-group'>
                                    <input type={showpassword ? "text" : "password"} className="form-control" id="mdp" name="mdp"
                                        value={values.mdp} onChange={handleChange} required
                                    />
                                    <button className='btn btn-outline-secondary' type="button" onClick={tooglePassword}
                                        style={{
                                            width: '40px',
                                            textAlign: 'center',
                                            outline: 'none',
                                        }}
                                    >
                                        {showpassword ? <IoIosEye /> : <IoIosEyeOff />}
                                    </button>
                                </div>
                                {
                                    errors.mdp && <div className="erreur" style={{
                                        color: 'red',
                                        paddingTop: '5px'
                                    }}>
                                        <b>{errors.mdp}</b>
                                    </div>
                                }
                            </div>
                            {/* <div className="mb-3 form-check">
                                <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                                <label className="form-check-label" htmlFor='exampleCheck1'>Se souvenir de moi</label>
                            </div>
                            <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault" />
                            </div> */}
                            {/* <button type="submit" className="btn btn-primary" onClick={handleSubmit} style={{
                                width: '100%'
                            }}>
                                Se connecter
                            </button> */}
                            <Button color='primary' variant='contained' style={{ width: '100%',height : '45px' }} onClick={handleSubmit}>
                                Se connecter
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Login