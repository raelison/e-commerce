import React from 'react';
import { useDisclosure } from '@mantine/hooks';
import { AppShell, Burger, Group } from '@mantine/core';


const Header = () => {
    const [opened, { toggle }] = useDisclosure();

    return (

        <>
             <AppShell.Header>
                <Group h="100%" px="md">
                <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                <h3>loGo</h3>
                </Group>
            </AppShell.Header>
        </>
    );
};

export default Header;