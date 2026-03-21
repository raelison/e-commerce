import React, { useEffect } from 'react';

import CategorieProd from '../../../components/Publics/MacroComponents/CategorieProd';
import CardProduit from '../../../components/Publics/CardProduit/CardProduit';

import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../../redux/CartRedux/CartActions/CartActions'
import { CategorieList } from '../../../redux/CategorieRedux/CategorieAction/CategorieAction';



const Produit = () => {

  const prod = useSelector(state => state.produit.products)
  

  const dispatch = useDispatch();
  const addToCartHandler = (nId, qty = 1) => {
    addToCart(nId, qty)(dispatch)
  }

  useEffect(() => {
    CategorieList()(dispatch)
  }, []);

  
  const categorie = useSelector(state => state.categorie.categorie);

  const getState = useSelector(state => state.cart.cartItems);
  localStorage.setItem('cartItems', JSON.stringify(getState));

  return (
    <>

      <div>
        <div className="mx-auto max-w-2xl px-4 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <div className='flex ml-lg'>
            <h2 className="text-2xl mt-4 font-bold tracking-tight text-gray-500">Nos produits</h2>
            <div className='ml-9 pb-4'>
              <CategorieProd 
                categorie={categorie}
              />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:gap-x-8">

            {prod.map((product) => (
              <CardProduit
                key={product.id_product}
                id={product.id_product}
                name={product.nom}
                price={product.prix}
                bgImages={product.image}

                addToCart={addToCartHandler}
              />
            ))}
          </div>
        </div>

      </div>

    </>
  );
};

export default Produit;