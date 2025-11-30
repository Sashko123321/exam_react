import {API_URL} from "../../config/api.config.ts";
import axios from "axios";

const instance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
})


instance.interceptors.request.use(async (config) => {
    console.log("< REQUEST >",config.method,  config.url, config.params, config.data)
    return config;
})

instance.interceptors.response.use(
    (response) => {
        console.warn("< RESPONCE >", response.config.url, response.data);
        return response;
    },
    (error) => {
        console.warn("< RESPONCE >", error?.response?.data || error.message);
        throw error;
    }

);
export default instance;