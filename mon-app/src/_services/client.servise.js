import Axios from "./axios.service"

let getAllClient = () => {
    return Axios.get('/users')
}

let getOneClient = (uid) => {
    return Axios.get('/users'+uid)
}

export const clientServise = { getAllClient, getOneClient}