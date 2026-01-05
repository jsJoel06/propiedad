import axios from "axios";

const API_PROPIEDAD = 'http://localhost:8080/propiedades';

const getPropiedades = async () => {
    try{
        const response = axios.get(API_PROPIEDAD);
        return (await response).data;
    }catch(err){
        console.error('Error interno de servidor');
        throw err;
    }
};

const getById = async (id: number) => {
    try{
        const response = await axios.get(`${API_PROPIEDAD}/${id}`);
        return response.data;
    }catch(err){
        console.error('Error al obtener get');
        throw err;
    }
}

export {getPropiedades, getById};