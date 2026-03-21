
let getTheme = () => {
   return localStorage.getItem("theme")
}
let getThemeImg = () => {
    return localStorage.getItem("background")
}

let setTheme = (theme) => {
   return  localStorage.setItem("theme", theme)
   

}

let setThemeImg = (img) => {
    return localStorage.setItem("background", img)
 }



export const themeService = { setTheme,getTheme,getThemeImg,setThemeImg}