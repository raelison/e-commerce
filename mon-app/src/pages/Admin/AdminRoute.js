import React from 'react';
import { Route, Routes} from 'react-router-dom';

import {LayoutAdmin,Dashboard} from '../Admin';
import {TableList,TableAdd,TableEdit} from '../Admin/Table';
import {Client,ClientAdd} from '../Admin/Clients';

import Error from '../../_utils/Error/Error';
import CommandeList from './Commande/CommandeList';
import MenuList  from './Menu/MenuList';

const AdminRoute = () => {
    return (
        <Routes>
        <Route  element={<LayoutAdmin/>}>
                <Route index element={<Dashboard/>}/>

                <Route path='Dashboard' element={<Dashboard/>}/>

                <Route path='Menu' element={<MenuList/>}/>

                <Route path='Commande' element={<CommandeList/>}>
                </Route>

                <Route  path='Client'>
                    <Route index element={<Client/>}/>
                    <Route path='nouveau' element={<ClientAdd/>}/>
                </Route>

                <Route  path='Table'>
                    <Route index element={<TableList/>}/>
                    <Route path='nouveau' element={<TableAdd/>}/>
                    <Route path='edit/:id' element={<TableEdit/>}/>
                </Route>
                

                <Route path='*' element={<Error/>}/>

        </Route>
        </Routes>
    );
};

export default AdminRoute;