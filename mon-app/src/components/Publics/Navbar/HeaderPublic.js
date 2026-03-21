import {
    Group,
    Button,
    Divider,
    Box,
    Burger,
    Drawer,
    ScrollArea,
    rem,
    Avatar,
    ActionIcon
  } from '@mantine/core';


  import { useDisclosure } from '@mantine/hooks';
  import classes from './styles/HeaderPublic.module.css';

  import { Link } from "react-router-dom"
  
  const lien = [
    { name: 'Acceuil',  to: '/acceuil'},
    { name: 'Registre',  to: '/registre'},
  ]
  export function HeaderPublic() {
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
   
    return (
      
      
      <Box  pb={10}>
          <Group justify="space-between" h="100%">
            <h1>logo</h1>
  
            <Group h="100%" gap={0} visibleFrom="sm">
            {lien.map((item) => (
                    <span
                      key={item.name}
                      >
                        <Link className={classes.link} color="foreground" to={item.to}>
                          {item.name}
                        </Link>
                     </span>
                            
                  ))}
            </Group>
  
            <Group visibleFrom="sm">
            <ActionIcon variant="transparent" color="gray" aria-label="Settings">
               <Avatar radius="xl" />
            </ActionIcon>
              
              <Button>Sign up</Button>
            </Group>
  
            <Burger opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" />
          </Group>
  
        <Drawer
          opened={drawerOpened}
          onClose={closeDrawer}
          size="100%"
          padding="md"
          title="Navigation"
          hiddenFrom="sm"
          zIndex={1000000}
        >
          <ScrollArea h={`calc(100vh - ${rem(80)})`} mx="-md">
            <Divider my="sm" />
  
            {lien.map((item) => (
                    <span
                      key={item.name}
                      >
                        <Link className={classes.link} color="foreground" to={item.to}>
                          {item.name}
                        </Link>
                     </span>
                            
                  ))}
  
            <Divider my="sm" />
  
            <Group justify="center" grow pb="xl" px="md">
              <Button variant="default">Log in</Button>
              <Button>Sign up</Button>
            </Group>
          </ScrollArea>
        </Drawer>
      </Box>
    );
  }