import axios from "axios";

export const getModelo = async () => {
    const response = await axios.get('https://api.escuelajs.co/api/v1/categories');
    return response.data;
}