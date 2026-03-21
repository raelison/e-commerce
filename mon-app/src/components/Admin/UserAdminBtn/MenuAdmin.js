import React from 'react';
import {  UnstyledButton,Menu, Group, rem } from '@mantine/core';
import {
  IconLogout,
  IconSettings,
  IconSwitchHorizontal
} from '@tabler/icons-react';
import UserAdmin from './UserAdmin';

import classes from './style/UserAdmin.module.css';

const MenuAdmin = ({logout}) => {
    return (
        <Group justify="center">
            <Menu
                offset={3}
                width={250}
                position="top"
                arrowPosition='center'
                transitionProps={{ transition: 'pop' }}
                withinPortal
            >
                <Menu.Target>
                    <UnstyledButton className={classes.user}>
                        <UserAdmin/>
                    </UnstyledButton>
                </Menu.Target>
                <Menu.Dropdown>
                
                <Menu.Label>Settings</Menu.Label>
                <Menu.Item
                    leftSection={<IconSettings style={{ width: rem(16), height: rem(16) }} stroke={1.5} />}
                >
                    Account settings
                </Menu.Item>
                <Menu.Item
                    leftSection={
                    <IconSwitchHorizontal style={{ width: rem(16), height: rem(16) }} stroke={1.5} />
                    }
                >
                    Change account
                </Menu.Item>
                <Menu.Item
                    leftSection={<IconLogout style={{ width: rem(16), height: rem(16) }} stroke={1.5} />}
                   onClick={logout}
                >
                    Se déconnecter
                </Menu.Item>
                
                </Menu.Dropdown>
            </Menu>
    </Group>
    );
};

export default MenuAdmin;