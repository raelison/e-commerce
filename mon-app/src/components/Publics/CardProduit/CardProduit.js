import React, { useState } from 'react';

const CardProduit = ({ id, name, price, bgImages, addToCart }) => {

    const [qty, setQty] = useState(1);


    const onAdd = (id) => {
        setQty(qty + 1);
    };

    const onRemove = (id) => {
        setQty(qty > 1 ? qty - 1 : 1);
    };
    console.log(bgImages)
    const bgImage = {
        // backgroundImage: `${bgImages ? `url(http://localhost:2000/${bgImages})`: bgImages }`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        height: "100%",
        width: "100%",
    };
    return (
        <>
            <div className='p-2 bg-white-100 rounded-xl shadow-md'>
                <div key={id} className="group relative">
                    <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-60">
                        <div
                            className="bg-cover bg-center dark:text-white items-center"
                            style={bgImage}
                        >
                            <img src={`http://localhost:2000/${bgImages}`} className="card-img-top" alt={name}
                                style={bgImage}
                            />


                        </div>

                    </div>
                    <div className="mt-4 flex justify-between">
                        <div>
                            <h3 className="text-md font-bold text-blue-700">

                                <span aria-hidden="true" className="absolute inset-0" />
                                {name}

                            </h3>

                        </div>
                        <p className="text-sm font-medium text-gray-900">{price} AR</p>
                    </div>
                    <div>{}</div>

                </div>
                <div className='flex justify-between  items-center '>
                    <div className=" items-center mt-6 ml-4">
                        <button onClick={() => { onRemove(id) }} className="h-7 w-7 shadow-lg focus:outline-none hover:bg-red-700 justify-center items-center font-bold bg-red-600 rounded-full text-red-100">-</button>
                        <span className="mx-2">{qty}</span>
                        <button onClick={() => { onAdd(id) }} className="h-7 w-7 shadow-lg focus:outline-none hover:bg-green-700 justify-center items-center font-bold bg-green-600 rounded-full text-green-100">+</button>
                    </div>
                    <button
                        className='mt-6 flex w-25 items-center 
                            justify-center rounded-md border border-transparent 
                            bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none
                            focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                        onClick={
                            () => {
                                addToCart(id, qty);
                            }
                        }

                    >
                        Ajout panier
                    </button>
                </div>
            </div>
        </>
    );
};

export default CardProduit;