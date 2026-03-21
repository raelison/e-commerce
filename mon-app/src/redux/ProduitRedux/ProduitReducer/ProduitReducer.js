import {
    NOUR_LIST_FAIL,
    NOUR_LIST_REQUEST,
    NOUR_LIST_SUCCESS,
    NOUR_ALL_LIST_FAIL,
    NOUR_ALL_LIST_REQUEST,
    NOUR_ALL_LIST_SUCCESS,
  } from '../ProduitType/ProduitType';

export const ProduitReducer = (
    state = {
         products: [], 
     },
    action,
  ) => {
    const { type, payload } = action;
    switch (type) {
      case NOUR_LIST_REQUEST:
        return { loading: true, products: [] };
      case NOUR_LIST_SUCCESS:
        return {
          loading: false,
          products: payload.products,
        };
      case NOUR_LIST_FAIL:
        return { loading: false, error: payload };
      default:
        return state;
    }
  };

  export const ProduitAllReducer = (
    state = {
         productAll: [], 
     },
    action,
  ) => {
    const { type, payload } = action;
    switch (type) {
      case NOUR_ALL_LIST_REQUEST:
        return { loading: true, productAll: [] };
      case NOUR_ALL_LIST_SUCCESS:
        return {
          loading: false,
          productAll: payload.productAll,
        };
      case NOUR_ALL_LIST_FAIL:
        return { loading: false, error: payload };
      default:
        return state;
    }
  };