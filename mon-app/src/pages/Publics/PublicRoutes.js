import React from 'react';

import Error from '../../_utils/Error/Error';
import Home from './Home'
import Layout from './Layout';
import Registre from './Registre';
import Cart from './Carts/Cart';
import Produit from './Produits/Produit';

import { Route, Routes } from 'react-router-dom';
import ValidationCommandes from './validationCommande/ValidationCommandes';
import AuthGuardLogUser from '../../_helpers/AuthGuardLogUser';


const PublicRoutes = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />

                <Route path='acceuil' element={<Home />} />

                <Route path='produit' element={<Produit />} />
                <Route path='paniers' element={<Cart />} />

                <Route path='validation commande' element={
                    <AuthGuardLogUser>
                        <ValidationCommandes />
                    </AuthGuardLogUser>
                } />

                <Route path='registre' element={<Registre />} />

                <Route path='*' element={<Error />} />

            </Route>
        </Routes>
    );
};

export default PublicRoutes;