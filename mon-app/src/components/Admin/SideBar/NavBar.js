import { React,useEffect,useState }from 'react';
import { useDisclosure } from '@mantine/hooks';
import { accountService } from '../../../_services/account.service';
import { useNavigate } from 'react-router-dom';
import classes from './style/NavBar.module.css';
import { Link } from "react-router-dom"
import { Collapse,rem,Center,AppShell, Burger, Group, Text,Badge, ScrollArea } from '@mantine/core';
import MenuAdmin from '../UserAdminBtn/MenuAdmin';

import { IconChevronRight,IconUser, IconCheckbox, } from '@tabler/icons-react';
  
const links = [
  { icon: IconCheckbox, name: 'Commandes', to: '/admin/Commande',notifications: 3 },
  { icon: IconUser, name: 'Clients',to: '/admin/Client', notifications: 4 },
];

const lien = [
    { icon: IconCheckbox,name: 'Dashboard',  to: '/admin/Dashboard'},
    { icon: IconCheckbox,name: 'Table',  to: '/admin/Table'},
    { icon: IconCheckbox,name: 'Produits', 
      links: [
        {name: 'Catégories', to: '/admin/Produits/Categorie'},
        {name: 'Nourritures', to: '/admin/Produits/Nouritures'}
      ]},
  ]




const NavBar = () => {
    const [opened, { toggle }] = useDisclosure();
    const [openeds, setOpeneds] = useState();
    const [active, setActive] = useState(window.location.pathname);

    let navigate = useNavigate();

    const logout = () => {
        accountService.logout()
        navigate('/')
    }
    return (
        <>
        <AppShell.Navbar p="md">
        <Group>
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Center>
             <Text>Navbar</Text>
          </Center>
         
        </Group>
        <div className={classes.section}>
            <div className={classes.navbarMain}>
              {links.map((item) => (
                                <Link  to={item.to}  key={item.name} 
                                        className={classes.link}
                                        data-active={item.to === active || undefined}
                                        onClick={() => {
                                          setActive(item.to);
                                        }} 
                                >
                                  <div className={classes.mainLinkInner}>
                                    <item.icon size={20} className={classes.mainLinkIcon} stroke={1.5} />
                                    {item.name}
                                  </div>
                                  
                                  <Badge size="sm" 
                                   variant="gradient"
                                   gradient={{ from: 'orange', to: 'yellow', deg: 99 }} 
                                   className={classes.mainLinkBadge}>
                                    {item.notifications}
                                  </Badge>
                                </Link>
                                    
                          ))}
            </div>
        </div>

        <div className={classes.navbarMain}>
          {lien.map((item) => (
                  
                                <ScrollArea 
                                key={item.name}>
                                  {Array.isArray(item.links)
                                    ? <span  
                                      onClick={() => setOpeneds((o) => !o)} 
                                      className={classes.link}
                                      >
                                   
                                        <div className={classes.mainLinkInner}>
                                                    <item.icon size={20} className={classes.mainLinkIcon} stroke={1.5} />
                                                    {item.name}
                                        </div>
                                      {Array.isArray(item.links) && (
                                        <IconChevronRight
                                          className={classes.chevron}
                                          stroke={1.5}
                                          style={{
                                            width: rem(16),
                                            height: rem(16),
                                            transform: openeds ? 'rotate(-90deg)' : 'none',
                                          }}
                                        />
                                        
                                      )}
                                      {/* {<Badge size="sm" 
                                        color='red'>
                                        </Badge>} */}
                                  </span>
                                    : <Link 
                                        to={item.to} 
                                        key={item.name} 
                                        className={classes.link}
                                        data-active={item.to === active || undefined}
                                        onClick={() => setActive(item.to)} 
                                        >
                                                <div className={classes.mainLinkInner}>
                                                    <item.icon size={20} className={classes.mainLinkIcon} stroke={1.5} />
                                                    {item.name}
                                                </div>
                                        </Link>} 
                                  
                                    {Array.isArray(item.links)
                                    ? <Collapse in={openeds}>{(Array.isArray(item.links) ? item.links : []).map((link) => (
                                        <Link
                                        key={link.name}
                                        className={classes.souslink}
                                        to={link.to}
                                        data-active={link.to === active || undefined}
                                        onClick={() => setActive(link.to)} 
                                        >
                                        {link.name}
                                        </Link>
                                        ))}</Collapse>
                                    : null} 
                                </ScrollArea>
                        ))}
        </div>

        {/* <div className={classes.navbarMain}>
          {lien.map((item) => (
                            <Link to={item.to}  key={item.name} 
                                    className={classes.link}
                                    data-active={item.name === active || undefined}
                                    onClick={() => {
                                      setActive(item.name);
                                    }} 
                            >
                              {item.name}
                            </Link>
                                
                      ))}
        </div> */}

        <div className={classes.footer}>
           <MenuAdmin logout={logout}/>
        </div>
       </AppShell.Navbar>
       </>
    );
};

export default NavBar;