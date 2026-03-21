import React from 'react';
import MenuCard from '../../../components/Admin/MenuCard/MenuCard';

const menu = [
      { catId: 1, designCat: 'Basic Tee', nourriture: [
        {nId: 1,designNour: 'Catégories',dispo : 0},
        {nId: 2,designNour: 'Nourritures',dispo : 0}
      ]},
      { catId: 2, designCat: 'Tee', nourriture: [
        {nId: 1,designNour: 'Catégories',dispo : 1},
        {nId: 2,designNour: 'Nourritures',dispo : 1}
      ]},
      { catId: 3, designCat: 'hghTee', nourriture: [
        {nId: 1,designNour: 'Catégories',dispo : 0},
        {nId: 2,designNour: 'Nourritures',dispo : 1}
      ]},
      { catId: 4, designCat: 'Bc Tee', nourriture: [
        {nId: 1,designNour: 'Catégories',dispo : 0},
        {nId: 2,designNour: 'Nourritures',dispo : 0}
      ]},
      { catId: 5, designCat: 'ic Tee', nourriture: [
        {nId: 1,designNour: 'Catégories',dispo: 1},
        {nId: 2,designNour: 'Nourritures',dispo:0}
      ]},
  ]
const MenuList = () => {
    return (
      <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-start mb-4">Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {menu.map((menu) => (
  
          <MenuCard key={menu.catId} category={menu} />
         
        ))}
      </div>
    </div>
    );
};

export default MenuList;