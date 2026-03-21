import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listProduct } from '../../../redux/ProduitRedux/ProduitActions/ProduitActions';
import { remCart } from '../../../redux/CartRedux/CartActions/CartActions';

const CartItems = ({ keyId, valueQty, addTot,onChangeQty }) => {

    // const qtyCartItem = useSelector(state => state.cart.cartItems[keyId])
    const dispatch = useDispatch(); 

    useEffect(() => {
        listProduct()(dispatch)
    }, []);


    const prod = useSelector(state => state.produitAll.productAll)

    const item = prod.filter(i => i.id_product === keyId);
   
    const remCartHandler = () => {
        remCart(keyId)(dispatch)
    }
    return (
        <>
       {
        item.length > 0 && valueQty !== 0 ? ( 
            <div className="flex items-center border-b p-4">
            <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                <img
                    src={`http://localhost:2000/${item[0].image}`}
                    alt={item[0].imageAlt}
                    className="h-full w-full object-cover object-center"
                />
            </div>
            <div className="ml-4 flex-1">
                <div className="text-lg font-semibold">{item[0].nom}</div>
                <div className="text-gray-600">{item[0].prix * valueQty} Ar</div>
            </div>

            <div>
                <div>{item[0].description}</div>
            </div>

            <div className="flex flex-1 flex-col items-end justify-between text-sm">

                <div className="items-end">
                    <button onClick={() => { onChangeQty(keyId, valueQty > 1 ? valueQty - 1 : 1); addTot()}} className="p-2 text-red-600">-</button>
                    <span className="mx-2">{valueQty}</span>
                    <button onClick={() => { onChangeQty(keyId, valueQty + 1); addTot() }} className="p-2 text-green-600">+</button>
                </div>
                <button
                     onClick={() => remCartHandler()}
                    type="button"
                    className="font-medium text-red-600 hover:text-red-500"
                >
                    Remove
                </button>
            </div>
        </div>
        ): <div></div>
       }
       </>
    );
};

export default CartItems;