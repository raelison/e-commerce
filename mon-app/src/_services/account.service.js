import Axios from "./axios.service"

let connexion = (log) => {
    return Axios.post('/auth/login',log);
}

let saveToken = (token) => {
    localStorage.setItem('token', token)
}

let logout = () => {
    localStorage.removeItem('token')
}

let isLogged = () => {
    let token = localStorage.getItem('token');
    return !!token;
}

let getToken = () => {
    let token = localStorage.getItem('token');
    return token
}

export const accountService = { saveToken, logout, isLogged, connexion,getToken};