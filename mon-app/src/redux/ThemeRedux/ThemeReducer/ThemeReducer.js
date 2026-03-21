import {THEME_CHANGE}  from '../ThemeType/ThemeType';
import BiryaniImg1 from "../../../assets/slide/biryani3.png";
import BiryaniImg2 from "../../../assets/slide/biryani.png";
import BiryaniImg3 from "../../../assets/slide/biryani2.png";


export const ThemeReducer = (
    state = { 
        mode: "",
        img:[
            {
              id: 1,
              img: BiryaniImg1,
            },
            {
              id: 2,
              img: BiryaniImg2,
            },
            {
              id: 3,
              img: BiryaniImg3,
            },
          ]
    },
    action,
  ) => {
    const { type, payload} = action;
    switch (type) {
        case THEME_CHANGE :
            return{
                ...state,
                mode: payload.mode
                };
        default:
            return state;
    }
    
  }