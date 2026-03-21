import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { listProductParCategorie } from '../../../redux/ProduitRedux/ProduitActions/ProduitActions';
const CategorieProd = ({categorie}) => {
  const [selected, setSelected] = useState(9);

  const dispatch = useDispatch()

  
  useEffect( ()=>{
      listProductParCategorie(selected)(dispatch)
  },[])

  const listParCategorieHandler = (v) => {
    listProductParCategorie(v)(dispatch)
  }
  
  return (
    <>
       <div className="flex bg-gray-100 p-1.5 rounded-full ">
      {categorie.map(button => (
        <button
          key={button.id}
          onClick={() => {setSelected(button.id); listParCategorieHandler(button.id) }}
          className={`px-4 py-2 rounded-full cursor-pointer transition-colors ${
            selected === button.id
              ? ' font-bold bg-blue-500 animate-bounce -translate-x-6 text-white'
              : 'bg-transparent font-medium text-gray-700 hover:text-black'
          }`}
        >
          {button.categorie}
        </button>
      ))}
    </div>
    </>
  );
};

export default CategorieProd;