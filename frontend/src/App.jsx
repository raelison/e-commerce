// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, Navigate, } from 'react-router-dom'
import { useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
// import Index from './components/Index'
// import Login from './admin/Login'
// import Home from './admin/Home'
import Dashboard from './admin/Dashboard'
import Nourriture from './admin/Nourriture'
import NourritureAjout from './admin/NourritureAjout'
import NourritureModification from './admin/NourritureModification'
import NourritureDetail from './admin/NourritureDetail'
import Categorie from './admin/Categorie'
import CategorieAjout from './admin/CategorieAjout'
import CategorieModification from './admin/CategorieModification'
import Commande from './admin/Commande'
import CommandeSurPlace from './admin/CommandeSurPlace'
import CommandeSurPlaceAjout from './admin/CommandeSurPlaceAjout'
import CommandeSurPlaceModification from './admin/CommandeSurPlaceModification'
import CommandeSurPlaceVoir from './admin/CommandeSurPlaceVoir'
import TableAManger from './admin/TableAManger'
import TableAMangerAjout from './admin/TableAMangerAjout'
import TableAMangerModification from './admin/TableAMangerModification'
import Gerer from './admin/Gerer'
import GererAjout from './admin/GererAjout'
import GererModification from './admin/GererModification'
import Login from './admin/Login'
import CommandeDomicile from './admin/CommandeDomicile'
import CommandeDomicileVoir from './admin/CommandeDomicileVoir'

import Client from './Frontend/Client'
import Panier from './Frontend/Panier'
import LoginClient from './Frontend/LoginClient'
import RegisterClient from './Frontend/RegisterClient'

import 'react-toastify/dist/ReactToastify.css'
import './admin/code/dashboard.css'
// import jwt from 'jsonwebtoken'
// import { default as jwt_decode} from 'jwt-decode'
// import './App.css'


function App() {
  const token = localStorage.getItem('token')
  useEffect(() => {
    // if(token){
    //   const decoded = jwt_decode(token)
    //   const current = Date.now() / 1000
    //   if(decoded.exp < current){
    //     console.log('Oups')
    //   }
    // }
  }, [])
  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            {/* <Route path="/" element={<Navigate to="/home"/>}></Route> */}
            {/* {
              token !== null ? <Route path="/dashboard" element={<Dashboard/>}></Route> : 
              <Route path="/login" element={<Login/>}></Route>
            } */}

            {
              (localStorage.getItem('token') === 'null' || !localStorage.getItem('token')) ?
                <>
                  <Route path="/dashboard" element={<Navigate to="/login" />}></Route>
                  <Route path="/materiel-electrique" element={<Navigate to="/login" />}></Route>
                  <Route path="/materiel-electrique/materiel-electrique-ajout" element={<Navigate to="/login" />}></Route>
                  <Route path="/materiel-electrique/materiel-electrique-detail/:idNourriture" element={<Navigate to="/login" />}></Route>
                  <Route path="/materiel-electrique/materiel-electrique-modification/:idNourriture" element={<Navigate to="/login" />}></Route>
                  <Route path="/categorie" element={<Navigate to="/login" />}></Route>
                  <Route path="/categorie/categorie-ajout" element={<Navigate to="/login" />}></Route>
                  <Route path="/categorie/categorie-modification/:idCategorie" element={<Navigate to="/login" />}></Route>
                  <Route path="/table" element={<Navigate to="/login" />}></Route>
                  <Route path="/table/table-ajout" element={<Navigate to="/login" />}></Route>
                  <Route path="/table/table-modification/:idTable" element={<Navigate to="/login" />}></Route>
                  <Route path="/commande" element={<Navigate to="/login" />}></Route>
                  <Route path="/commande/commande-sur-place" element={<Navigate to="/login" />}></Route>
                  <Route path="/commande/commande-sur-place/ajout/:id" element={<Navigate to="/login" />}></Route>
                  <Route path="/commande/commande-sur-place/voir/:id" element={<Navigate to="/login" />}></Route>
                  <Route path="/commande/commande-sur-place/modification/:idCommandeSurPlace" element={<Navigate to="/login" />}></Route>
                  <Route path="/gerer" element={<Navigate to="/login" />}></Route>
                  <Route path="/gerer/gerer-ajout" element={<Navigate to="/login" />}></Route>
                  <Route path="/gerer/gerer-modification/:idGerer" element={<Navigate to="/login" />}></Route>
                </>
                :
                <>
                  <Route path="/dashboard" element={<Dashboard />}></Route>
                  <Route path="/materiel-electrique" element={<Nourriture />}></Route>
                  <Route path="/materiel-electrique/materiel-electrique-ajout" element={<NourritureAjout />}></Route>
                  <Route path="/materiel-electrique/materiel-electrique-detail/:idNourriture" element={<NourritureDetail />}></Route>
                  <Route path="/materiel-electrique/materiel-electrique-modification/:idNourriture" element={<NourritureModification />}></Route>
                  <Route path="/categorie" element={<Categorie />}></Route>
                  <Route path="/categorie/categorie-ajout" element={<CategorieAjout />}></Route>
                  <Route path="/categorie/categorie-modification/:idCategorie" element={<CategorieModification />}></Route>
                  <Route path="/table" element={<TableAManger />}></Route>
                  <Route path="/table/table-ajout" element={<TableAMangerAjout />}></Route>
                  <Route path="/table/table-modification/:idTable" element={<TableAMangerModification />}></Route>
                  <Route path="/commande" element={<Commande />}></Route>
                  <Route path="/commande/commande-sur-place" element={<CommandeSurPlace />}></Route>
                  <Route path="/commande/commande-sur-place/ajout/:id" element={<CommandeSurPlaceAjout />}></Route>
                  <Route path="/commande/commande-sur-place/voir/:id" element={<CommandeSurPlaceVoir />}></Route>
                  <Route path="/commande/commande-sur-place/modification/:idCommandeSurPlace" element={<CommandeSurPlaceModification />}></Route>
                  <Route path="/gerer" element={<Gerer />}></Route>
                  <Route path="/gerer/gerer-ajout" element={<GererAjout />}></Route>
                  <Route path="/gerer/gerer-modification/:idGerer" element={<GererModification />}></Route>
                </>
            }

            <Route path='/commande/commande-a-domicile' element={<CommandeDomicile/>}></Route>
            <Route path='/commande/commande-a-domicile/:idDomicile' element={<CommandeDomicileVoir/>}></Route>

            <Route path="/" element={<Navigate to="/login" />}></Route>
            <Route path="/login" element={<Login />}></Route>
            
            <Route path='/client' element={<Client/>}></Route>
            <Route path='/login-client' element={<LoginClient/>}></Route>
            <Route path='/register-client' element={<RegisterClient/>}></Route>
            <Route path='/panier' element={<Panier/>}></Route>

            {/* <Route path="/home" element={<Login/>}></Route> */}
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
