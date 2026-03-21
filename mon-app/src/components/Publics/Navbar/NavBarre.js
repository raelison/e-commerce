import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Burger, Group } from '@mantine/core';
import DarkMode from '../../../_utils/DarkMode';
import { useDisclosure } from '@mantine/hooks';
import { ShoppingCartIcon } from '@heroicons/react/24/solid'
import { useSelector } from 'react-redux';



const Menu = [
  { name: 'Acceuil', to: '/acceuil' },
  { name: 'Menu', to: '/produit' },
]

const NavBarre = () => {
  const [open, setOpen] = useState(false);
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);

  let sum = 0;
  const totQty = useSelector(state => state.cart.cartItems);
  for (const key in totQty) {
    if (totQty.hasOwnProperty(key)) {
      sum += totQty[key]
    }

  }
  return (
    <>
      <div className="shadow-md 
          bg-red dark:bg-gray-900 
          dark:text-white duration-200">
        <div className="container py-3 sm:py-0">
          <div className="flex justify-between items-center">

            <div>

              <Link to={'/acceuil'} className="font-bold text-2xl sm:text-3xl flex gap-2">
                
                e-bay
              </Link>

            </div>
            <Group h="100%" gap={0} visibleFrom="sm">
              {Menu.map((item) => (
                <span
                  key={item.name}
                >
                  <Link className="inline-block  py-4 px-2 hover:text-orange-500" color="foreground" to={item.to}>
                    {item.name}
                  </Link>
                </span>

              ))}
            </Group>
            <div className="flex justify-between items-center">
              <DarkMode />

              <div className="ml-4 flow-root lg:ml-6">
                <span className="group -m-2 flex items-center p-2" >
                  <Link to={"/paniers"}>
                    <ShoppingCartIcon
                      className={`h-6 w-6 flex-shrink-0 ${ sum !== 0 ? "text-green-400 group-hover:text-green-600": "text-red-400 group-hover:text-red-500" } `}
                      aria-hidden="true"
                    />
                  </Link>
                  <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">{sum}</span>
                  <span className="sr-only">items in cart, view bag</span>
                </span>
              </div>

              <Burger color='light-dark(var(--mantine-color-black), var(--mantine-color-white))' opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" />
            </div>

          </div>
        </div>

      </div>

    </>
  );
};

export default NavBarre;