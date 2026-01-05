import axios from "axios";

const API_AUTH = 'http://localhost:8080/api/auth';

//PARA EL LOGIN 
const postLogin = async (email: string , password: string) => {
    try{
        const response = await axios.post(`${API_AUTH}/login`,{
            email,
            password
        });
        return response.data;
    }catch(err){
        console.error('Error en el servicio login');
        throw err;
    }
};

//PARA REGISTARTE SI AUN NO TIENES UNA CUENTA
const postRegister = async (email: string, password: string) => {
    try{
        const response = await axios.post(`${API_AUTH}/register`,{
            email,
            password
        });
        return response.data.rol;
    }catch(err) {
        console.error('error en el servidor register');
        throw err;
    }
};


export {postLogin , postRegister};