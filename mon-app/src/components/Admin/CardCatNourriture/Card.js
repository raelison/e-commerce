import React from 'react';

const Card = ({ title, items }) => {
    return (
        <div className="bg-gradient-to-t from-slate-800 from-10% via-slate-400 via-30% to-slate-10 to-90%  border border-gray-300 rounded-lg shadow-lg p-6 w-80">
          <h2 className="text-2xl font-bold mb-4">{title}</h2>
          <ul>
            {items.map((item, index) => (
              <li key={index} className="flex items-center mb-2">
                <input type="checkbox" id={item.name} name={item.name} className="mr-2" />
                <label htmlFor={item.name} className="text-lg">{item.name}</label>
              </li>
            ))}
          </ul>
          <label class="peer ...">
            <input type="checkbox" name="todo[1]" checked />
            Create a to do list
            </label>
            <svg class="peer-has-[:checked]:hidden ...">
             klsjkls
            </svg>
        </div>
      );
};

export default Card;