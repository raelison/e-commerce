import React from 'react';

import { NumberInput } from '@mantine/core';

const CardProduit = ({id, name, to ,price, qty ,bgImage}) => {
    return (
        <>
        <div>
            <div key={id} className="group relative">
                        <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                        <div
                        className="bg-cover bg-center dark:text-white items-center"
                        style={bgImage}
                        >
                            jddjd
                        </div>
                            
                        </div>
                        <div className="mt-4 flex justify-between">
                            <div>
                            <h3 className="text-sm text-gray-700">
                                <a href={to}>
                                <span aria-hidden="true" className="absolute inset-0" />
                                {name}
                                </a>
                            </h3>
                            <NumberInput
                            radius="xl"
                            min={1}
                            defaultValue={1}
                           />
                            </div>
                            <p className="text-sm font-medium text-gray-900">{price}</p>
                        </div>
                       
            </div>
                        <button
                            className='mt-6 flex w-full items-center 
                            justify-center rounded-md border border-transparent 
                            bd-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none
                            focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                        >
                            Ajout panier
                        </button>
         </div>
        </>
    );
};

export default CardProduit;