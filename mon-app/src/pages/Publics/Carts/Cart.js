import React from 'react'
import CartMenu from '../CartClient/CartMenu';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';



const Cart = () => {
    const tot = useSelector(state => state.tot.tot)
    return (
        <>

            <div className="container justify-center dark:text-white items-center duration-200 mt-3" >
                <div className="container">
                    <div className="grid w-18 grid-cols-1 sm:grid-cols-2 ">
                        <div className="flex order-1 sm:order-1 rounded-lg shadow-md pb-4 pr-4 pl-4 mt-2 border bg-white-100" >
                            <div className="flex-1 px-2 py-5 sm:px-0">
                                <div className="flex items-start justify-between">
                                    <h1 className="text-lg font-medium text-blue-600">Paniers</h1>
                                </div>

                                <div className="">
                                    <div className="flow-root">
                                        <CartMenu />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-2 border mt-2 ml-5 rounded-xl sm:order-2 gap-8" >
                            <div className="px-4 py-6 sm:px-6">
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                    <p>Sous-total</p>
                                    <p>{tot} Ar</p>
                                </div>
                                {/* <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p> */}
                                <div className="mt-6">
                                    <Link
                                        to="/Validation commande"
                                        className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700"
                                    >
                                        Commender
                                    </Link>
                                </div>
                                <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                                    <p>
                                        ou{' '}
                                        <Link
                                        to="/produit">
                                        <button
                                            type="button"
                                            className="font-medium text-indigo-600 hover:text-indigo-500"

                                        >
                                            voir autre chose 
                                            <span aria-hidden="true"> &rarr;</span>
                                        </button>
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
};

export default Cart;