
import {
    NOUR_LIST_FAIL,
    NOUR_LIST_REQUEST,
    NOUR_LIST_SUCCESS,
    NOUR_ALL_LIST_FAIL,
    NOUR_ALL_LIST_REQUEST,
    NOUR_ALL_LIST_SUCCESS,
  } from '../ProduitType/ProduitType';
import Axios from '../../../_services/axios.service';

  export const listProductParCategorie = (categorie) => async (dispatch) => {
   
    try {
      dispatch({
        type: NOUR_LIST_REQUEST,
      });
      const { data } = await Axios.get(
        `/getProductsByCategory/${categorie}`,
      );
      dispatch({
        type: NOUR_LIST_SUCCESS,
        payload:{
          products: data
        } 
      });
    } catch (error) {
      dispatch({
        type: NOUR_LIST_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
    }
  };

  export const listProduct = () => async (dispatch) => {
   
    try {
      dispatch({
        type: NOUR_ALL_LIST_REQUEST,
      });
      const { data } = await Axios.get(
        `/getProduct`,
      );
      dispatch({
        type: NOUR_ALL_LIST_SUCCESS,
        payload:{
          productAll: data
        } 
      });
    } catch (error) {
      dispatch({
        type: NOUR_ALL_LIST_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
    }
  };