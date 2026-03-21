
import {THEME_CHANGE}  from '../ThemeType/ThemeType';

export const Mode = (theme) => async (dispatch) => {
   
    dispatch({
        type: THEME_CHANGE ,
        payload: {
            mode: theme,
        },
      });
}