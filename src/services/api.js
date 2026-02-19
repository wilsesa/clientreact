import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:5192/",

})

export default api;