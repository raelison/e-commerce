import {
    CAT_LIST_REQUEST,
    CAT_LIST_SUCCESS,
    CAT_LIST_FAIL,
    CAT_SELECT
} from '../CategorieType/CategorieType';


export const CategorieReducer = (
    state = { categorie: [],loading:'' },
    action,
) => {
    const { type, payload } = action;
    switch (type) {
        case CAT_LIST_REQUEST:
            return {loading: true, categorie: [] };
        case CAT_LIST_SUCCESS:
            return {
                
                ...state,
                loading: false,
                categorie: payload.categorie,
            };
        case CAT_LIST_FAIL:
            return {...state, loading: false, error: payload };
        default:
            return state;
    }
}


export const CategorieSelectReducer = (
    state = { catSelect: null },
    action,
) => {
    const { type, payload } = action;
    switch (type) {
        case CAT_SELECT:
            return {
                ...state,
                catSelect: payload.catSelect,
            };
        default:
            return state;
    }
}