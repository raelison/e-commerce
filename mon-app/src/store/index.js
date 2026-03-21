import { applyMiddleware, combineReducers, createStore } from "redux";
import { thunk } from "redux-thunk";
import { cartReducer, totReducer } from "../redux/CartRedux/CartReducer/CartReducer";
import { ThemeReducer } from "../redux/ThemeRedux/ThemeReducer/ThemeReducer";
import { CategorieReducer, CategorieSelectReducer } from "../redux/CategorieRedux/CategorieReducer/CategorieReducer";
import { composeWithDevTools } from "@redux-devtools/extension";
import { ProduitAllReducer, ProduitReducer } from "../redux/ProduitRedux/ProduitReducer/ProduitReducer";


const reducer = combineReducers({
    cart: cartReducer,
    mode: ThemeReducer,
    categorie: CategorieReducer,
    produit: ProduitReducer,
    produitAll: ProduitAllReducer,
    catSelect: CategorieSelectReducer,
    tot: totReducer
});

const storageCartItems = localStorage.getItem('cartItems')
  ? JSON.parse(localStorage.getItem('cartItems'))
  : [];

const initialState = {
  cart: {
    cartItems: storageCartItems,
  },
};

const middleware = [thunk]
const store = createStore(
    reducer,
    initialState,
    composeWithDevTools(applyMiddleware(...middleware))
);
export default store;

