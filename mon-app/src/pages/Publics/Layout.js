import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBarre from '../../components/Publics/Navbar/NavBarre';

const Layout = () => {
    return (
        <div className="min-h-full">
                <NavBarre/>
            <main>
                <Outlet/>
            </main>
            
        </div>
    );
};

export default Layout;