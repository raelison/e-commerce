import React from 'react';
import { AppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet } from 'react-router-dom';
import Header from '../../components/Admin/SideBar/Header';
import NavBar from '../../components/Admin/SideBar/NavBar';

const LayoutAdmin = () => {
    const [ opened ] = useDisclosure();
    return (
        <AppShell
            layout="alt"
            header={{ height: 60 }}
            footer={{ height: 60 }}
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
            // aside={{ width: 300, breakpoint: 'md', collapsed: { desktop: false, mobile: true } }}
            padding="md"
            >
                <Header/>
                <NavBar/>
                <AppShell.Main>
                    <Outlet/> 
                </AppShell.Main>
                {/* <AppShell.Aside p="lg">Aside</AppShell.Aside> */}
                <AppShell.Footer p="md">Footer</AppShell.Footer>
                  
        </AppShell>
         
        
    );
};

export default LayoutAdmin;