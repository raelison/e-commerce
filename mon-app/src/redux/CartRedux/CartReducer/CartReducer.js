import {
  CART_ADD_ITEM,
  CART_CHANGE_QTY_ITEM_SUCCESS,
  CART_LIST_REQUEST,
  CART_LIST_SUCCESS,
  CART_REM_ITEM,
  CART_TOT,
} from '../CartType/CartType';

export const cartReducer = (
  state = {
    cartItems: {},
  },
  action,
) => {
  const { type, payload } = action;

  switch (type) {
   
    //Ajout panier
    case CART_ADD_ITEM:
      let qty = payload.qty;
      if (!!state.cartItems[payload.pId])
        qty = state.cartItems[payload.pId] + qty;
      return {
        ...state,
        cartItems: { ...state.cartItems, [payload.nId]: qty },
      };
    //Modifier qty
    case CART_CHANGE_QTY_ITEM_SUCCESS:
      return {
        ...state,
        cartItems: { ...state.cartItems, [payload.nId]: payload.qty },
      };
    case CART_REM_ITEM:
      return {
        ...state,
        cartItems: { ...state.cartItems, [payload.nId]: 0 },
      };

    default:
      return state;
  }
};

export const totReducer = (
  state = {
    tot: 0,
  },
  action,
) => {
  const { type, payload } = action;

  switch (type) {
    case CART_TOT:
      return {
        tot: payload.tot
      };
    default:
      return state;
  }

};

export const cartListReducer = (
  state = { products: {}, cartItems: {} },
  action,
) => {
  const { type, payload } = action;
  switch (type) {
    case CART_LIST_REQUEST:
      return {
        products: { ...state.products, [payload]: { loading: true } },
      };
    case CART_LIST_SUCCESS:
      return {
        products: {
          ...state.products,
          [payload._id]: { ...payload, loading: false },
        },
      };

    case CART_REM_ITEM:
      const { [payload.nId]: _, ...rest } = state.products;
      return {
        ...state,
        products: rest,
        loading: false,
      };

    default:
      return state;
  }
};