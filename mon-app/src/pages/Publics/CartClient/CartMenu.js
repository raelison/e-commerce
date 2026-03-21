import React, { useEffect, useState } from 'react';
import CartItems from './CartItems';



import { useDispatch, useSelector } from 'react-redux';
import { addTot, ChangeQtyCart } from '../../../redux/CartRedux/CartActions/CartActions'
import { listProduct } from '../../../redux/ProduitRedux/ProduitActions/ProduitActions';

const CartMenu = () => {


  //Modify Qty
  const dispatch = useDispatch();
  

  const getCartItems = useSelector(state => state.cart.cartItems);
  localStorage.setItem('cartItems', JSON.stringify(getCartItems));

  const [cartItemsArray, setCartItemmsArray] = useState([]);
  useEffect(() => {
    setCartItemmsArray(Object.entries(getCartItems).map(([key, value]) => {
      return { key: parseInt(key), value }
    }));
  }, [getCartItems]);


  useEffect(() => {
    listProduct()(dispatch)
  }, []);


  const prod = useSelector(state => state.produitAll.productAll);
  const mergedData = prod.filter(product => {
    return cartItemsArray.find(q => q.key === product.id_product);
  }).map(product => {
    const quantity = cartItemsArray.find(q => q.key === product.id_product);
    return {
      ...product,
      qty: quantity.value
    };
  });

  const tots = mergedData.reduce((acc, p) => {
    return acc + p.prix * p.qty;
  }, 0)

  addTot(tots)(dispatch);
  

  const ChangeQtyCartHandler = (nId, qty) => {
    ChangeQtyCart(nId, qty)(dispatch)
  }

  const addTotHandler = () => {
    addTot(tots)(dispatch);
  }
  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col space-y-4">
        {cartItemsArray.length === 0 ? (
          <div>
            Votre panier est vide
          </div>
        ) : (
          cartItemsArray.map(item => (
            <CartItems
              key={item.key}
              keyId={item.key}
              valueQty={item.value}
              addTot={addTotHandler}
              onChangeQty={ChangeQtyCartHandler}
            />
          ))
        )}
      </div>
    </div>
  );

};

export default CartMenu;