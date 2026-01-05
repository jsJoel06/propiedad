import axios from "axios";

const API_ADMIN = 'http://localhost:8080/api/admin';

// Función genérica para preparar el FormData (evita repetir código)
const prepararFormData = (propiedad: any, imagenes: File[]) => {
    const formData = new FormData();
    formData.append(
        'propiedad',
        new Blob([JSON.stringify(propiedad)], { type: 'application/json' })
    );
    imagenes.forEach((archivo) => {
        formData.append('imagenes', archivo);
    });
    return formData;
};

export const postSave = async (propiedad: any, imagenes: File[]) => {
    const formData = prepararFormData(propiedad, imagenes);
    const response = await axios.post(API_ADMIN, formData);
    return response.data;
}

export const getById = async (id: number | string) => {
    try {
        const response = await axios.get(`${API_ADMIN}/${id}`);
        return response.data;
    } catch (err) {
        console.error("Error en getById service:", err);
        throw err;
    }
};

export const updatePropiedad = async (id: number | string, propiedad: any, imagenes: File[]) => {
    const formData = new FormData();
    
    // 1. Convertimos el objeto a JSON y lo metemos en un Blob con el tipo correcto
    const datosBlob = new Blob([JSON.stringify(propiedad)], { type: 'application/json' });
    formData.append('propiedad', datosBlob);
    
    // 2. Agregamos las imágenes (si las hay)
    if (imagenes && imagenes.length > 0) {
        imagenes.forEach(img => {
            formData.append('imagenes', img);
        });
    }

    // 3. Enviamos con el Header multipart/form-data
    const response = await axios.put(`${API_ADMIN}/${id}`, formData, {
        headers: { 
            'Content-Type': 'multipart/form-data' 
        }
    });
    return response.data;
};

export const deletePropiedad = async (id: number) => {
    await axios.delete(`${API_ADMIN}/${id}`);
};