import React from 'react';
import { Route, Routes } from 'react-router-dom';
import LoginClients from './LoginClients';

import Error from '../../_utils/Error/Error';
import { AuthenticationImage } from './AuthenticationImage';
import RegisterClient from './RegisterClient';

const AuthRouter = () => {
    return (
        <Routes>
            <Route index element={<LoginClients/>}/>
            <Route path='/login' element={<LoginClients/>}/>
            <Route path='/registre' element={<RegisterClient/>}/>
            <Route path='/loginss' element={<AuthenticationImage/>}/>

            <Route path='*' element={<Error/>}/>
        </Routes>
    ); 
};

export default AuthRouter;