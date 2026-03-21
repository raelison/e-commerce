import React from 'react';

const MenuCard = ({ category }) => {
    return (
      <div className="border rounded-lg p-1 shadow-lg m-4">
        <div className='flex justify-between pl-3 pr-3 items-center mb-2'>
            <h2 className="text-xl font-bold mb-2">{category.designCat}</h2>
            <div>...</div>
        </div>
        <div className="border rounded-lg bg-gray-100 p-2 ">
            <ul>
            {category.nourriture.map((item) => (
                <li key={item.nId} className="flex items-center mb-1">
                <input type="checkbox" checked={item.dispo === 1} className="mr-2" />
                
                <span className={`${item.dispo === 0 ? 'line-through' : ''}`}>{item.designNour}</span>
                </li>
            ))}
            </ul>
        </div>
      </div>
    );
  };

export default MenuCard;