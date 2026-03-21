
import axios from 'axios';
import {
  CART_ADD_FAIL,
  CART_ADD_ITEM,
  CART_CHANGE_QTY_ITEM_FAIL,
  CART_CHANGE_QTY_ITEM_SUCCESS,
  CART_LIST_FAIL,
  CART_LIST_REQUEST,
  CART_LIST_SUCCESS,
  CART_REM_ITEM,
  CART_SAVE_SHIPPING_ADDRESS,
  CART_SAVE_PAYMENT_METHOD,
  CART_TOT,
} from '../CartType/CartType';


export const addToCart = (id, qty) => async (dispatch) => {
  //const { data } = await axios.get(`/api/products/${id}`);
  // if (!data.disponible) {
  //     dispatch({
  //     type: CART_ADD_FAIL,
  //     });
  //     return;
  // }
  await dispatch({
    type: CART_ADD_ITEM,
    payload: {
      nId: id/*data.P_Id*/,
      qty: Number(qty),
    },
  });


};

export const ChangeQtyCart = (id, qty) => async (dispatch) => {
  //const { data } = await axios.get(`/api/products/${id}`);
  // if (!data.disponible) {
  //     dispatch({
  //     type: CART_CHANGE_QTY_ITEM_FAIL,
  //     });
  //     return;
  // }
  dispatch({
    type: CART_CHANGE_QTY_ITEM_SUCCESS,
    payload: {
      nId: id/*data.P_Id*/,
      qty: Number(qty),
    },
  });

};

export const addTot = (tot) => async (dispatch) => {
  
  dispatch({
    type: CART_TOT,
    payload: {
      tot: Number(tot),
    },
  });

};

export const remCart = (id) => async (dispatch) => {
  //const { data } = await axios.get(`/api/products/${id}`);
  // if (!data.disponible) {
  //     dispatch({
  //     type: CART_CHANGE_QTY_ITEM_FAIL,
  //     });
  //     return;
  // }
  dispatch({
    type: CART_REM_ITEM,
    payload: {
      nId: id/*data.P_Id*/
    },
  });

};

// export const listCart = (pId) => async (dispatch, getState) => {

// };
