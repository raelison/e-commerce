import Axios from '../../../_services/axios.service';

import {
    CAT_LIST_REQUEST,
    CAT_LIST_SUCCESS,
    CAT_LIST_FAIL,
    CAT_SELECT
} from '../CategorieType/CategorieType';

export const CategorieList = () => async (dispatch) => {
    try {
        dispatch({
            type: CAT_LIST_REQUEST,
        });
        const { data } = await Axios.get(
            `/getCategory`,
        );
        dispatch({
            type: CAT_LIST_SUCCESS,
            payload: {
                categorie: data,
            },
        });
    } catch (error) {
        dispatch({
            type: CAT_LIST_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
    }

};

export const CategorieSelected = (cat) => async (dispatch) => {
    
        dispatch({
            type: CAT_SELECT,
            payload: {
                catSelect: cat
            },
        });
  

};