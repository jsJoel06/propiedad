import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postSave, updatePropiedad, getById } from '../service/adminService';

function AdminPropiedad() {
    const { id } = useParams(); // Detecta el ID de la URL
    const navigate = useNavigate();

    const initialState = {
        titulo: '',
        descripcion: '',
        precio: '',
        ciudad: '',
        habitaciones: 1,
        banos: 1,
        tipo: 'CASA',
        modalidad: 'VENTA'
    };

    const [propiedad, setPropiedad] = useState(initialState);
    const [imagenes, setImagenes] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // 1. Cargar datos si existe un ID (Modo Edición)
    useEffect(() => {
        if (id) {
            const cargarPropiedad = async () => {
                try {
                    setLoading(true);
                    const data = await getById(id);
                    setPropiedad(data);
                    
                    // Si el backend devuelve fotos, las cargamos en el preview
                    // Ajusta 'data.imagenes' o 'data.fotos' según tu modelo de Java
                    if (data.imagenesUrl) {
                        setPreviews(data.imagenesUrl.map((url: string) => `http://localhost:8080${url}`));
                    }
                } catch (err) {
                    setError('No se pudo cargar la información de la propiedad.');
                } finally {
                    setLoading(false);
                }
            };
            cargarPropiedad();
        }
    }, [id]);

    // 2. Limpieza de memoria para las URLs de vista previa
    useEffect(() => {
        return () => {
            previews.forEach(url => {
                if (url.startsWith('blob:')) URL.revokeObjectURL(url);
            });
        };
    }, [previews]);

    // 3. Manejo del envío del formulario
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!id && imagenes.length === 0) {
            setError('Por favor, selecciona al menos una imagen para la nueva propiedad.');
            return;
        }

        try {
            setLoading(true);
            setError('');

            if (id) {
                await updatePropiedad(id, propiedad, imagenes);
                alert('¡Propiedad actualizada con éxito!');
            } else {
                await postSave(propiedad, imagenes);
                alert('¡Propiedad publicada con éxito!');
            }

            navigate('/listar'); // Cambia esto a la ruta de tu tabla de administración
        } catch (err) {
            console.error(err);
            setError('Error al procesar la solicitud. Verifica la conexión con el servidor.');
        } finally {
            setLoading(false);
        }
    };

    // 4. Gestión de archivos
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const newFiles = Array.from(files);
            const updatedFiles = [...imagenes, ...newFiles];
            setImagenes(updatedFiles);
            
            const newPreviews = updatedFiles.map(file => URL.createObjectURL(file));
            // Si estamos editando, podrías querer mantener los previews antiguos o reemplazarlos
            setPreviews(newPreviews); 
        }
    };

    const removeImage = (index: number) => {
        const updatedFiles = imagenes.filter((_, i) => i !== index);
        const updatedPreviews = previews.filter((_, i) => i !== index);
        
        if (previews[index].startsWith('blob:')) {
            URL.revokeObjectURL(previews[index]);
        }
        
        setImagenes(updatedFiles);
        setPreviews(updatedPreviews);
    };

    return (
        <div className="max-w-5xl mx-auto my-10 p-4">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Encabezado Dinámico */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
                    <h2 className="text-3xl font-extrabold">
                        {id ? 'Editar Propiedad' : 'Nueva Propiedad'}
                    </h2>
                    <p className="text-blue-100 mt-2 opacity-90">
                        {id ? `Editando registro #${id}` : 'Completa la información para publicar'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
                    
                    {/* SECCIÓN IZQUIERDA: Multimedia y Descripción */}
                    <div className="space-y-6">
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">
                            Galería de Imágenes
                        </label>
                        <div className="relative group">
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                id="file-upload"
                                onChange={handleFileChange}
                            />
                            
                            {previews.length > 0 ? (
                                <div className="grid grid-cols-2 gap-4">
                                    {previews.map((url, index) => (
                                        <div key={index} className="relative group/item h-40">
                                            <img 
                                                src={url} 
                                                alt="Preview" 
                                                className="w-full h-full object-cover rounded-2xl shadow-md border border-gray-100" 
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover/item:opacity-100 transition-opacity hover:bg-red-600"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                            </button>
                                        </div>
                                    ))}
                                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-blue-300 rounded-2xl bg-blue-50/50 cursor-pointer hover:bg-blue-50 transition-colors">
                                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                        <span className="text-xs font-bold text-blue-500 mt-2">Añadir más</span>
                                    </label>
                                </div>
                            ) : (
                                <label htmlFor="file-upload" className="relative cursor-pointer block w-full h-80 rounded-3xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-blue-50 hover:border-blue-400 transition-all duration-500">
                                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                                            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                        </div>
                                        <p className="font-semibold text-gray-600">Subir imágenes</p>
                                        <p className="text-xs mt-1">Formatos: JPG, PNG, WEBP</p>
                                    </div>
                                </label>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Descripción Detallada</label>
                            <textarea
                                placeholder="Describe la propiedad..."
                                value={propiedad.descripcion}
                                rows={5}
                                onChange={e => setPropiedad({ ...propiedad, descripcion: e.target.value })}
                                className="w-full border border-gray-200 px-5 py-4 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all bg-gray-50/50"
                                required
                            />
                        </div>
                    </div>

                    {/* SECCIÓN DERECHA: Datos del Formulario */}
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Título del anuncio</label>
                                <input
                                    type="text"
                                    value={propiedad.titulo}
                                    onChange={e => setPropiedad({ ...propiedad, titulo: e.target.value })}
                                    className="w-full border border-gray-200 px-5 py-4 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Precio (USD)</label>
                                    <input
                                        type="number"
                                        value={propiedad.precio}
                                        onChange={e => setPropiedad({ ...propiedad, precio: e.target.value })}
                                        className="w-full border border-gray-200 px-5 py-4 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Ciudad</label>
                                    <input
                                        type="text"
                                        value={propiedad.ciudad}
                                        onChange={e => setPropiedad({ ...propiedad, ciudad: e.target.value })}
                                        className="w-full border border-gray-200 px-5 py-4 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-8 p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                            <div className="flex-1 space-y-3">
                                <label className="block text-[10px] font-black uppercase text-blue-400">Habitaciones</label>
                                <div className="flex items-center justify-between bg-white border border-blue-200 rounded-xl p-2 shadow-sm">
                                    <button type="button" onClick={() => setPropiedad(p => ({...p, habitaciones: Math.max(1, p.habitaciones - 1)}))} className="w-10 h-10 text-red-500 font-bold">−</button>
                                    <span className="font-bold text-xl text-gray-800">{propiedad.habitaciones}</span>
                                    <button type="button" onClick={() => setPropiedad(p => ({...p, habitaciones: p.habitaciones + 1}))} className="w-10 h-10 text-green-500 font-bold">+</button>
                                </div>
                            </div>
                            <div className="flex-1 space-y-3">
                                <label className="block text-[10px] font-black uppercase text-blue-400">Baños</label>
                                <div className="flex items-center justify-between bg-white border border-blue-200 rounded-xl p-2 shadow-sm">
                                    <button type="button" onClick={() => setPropiedad(p => ({...p, banos: Math.max(1, p.banos - 1)}))} className="w-10 h-10 text-red-500 font-bold">−</button>
                                    <span className="font-bold text-xl text-gray-800">{propiedad.banos}</span>
                                    <button type="button" onClick={() => setPropiedad(p => ({...p, banos: p.banos + 1}))} className="w-10 h-10 text-green-500 font-bold">+</button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase">Tipo</label>
                                <select value={propiedad.tipo} onChange={e => setPropiedad({ ...propiedad, tipo: e.target.value })} className="w-full border-b-2 border-gray-200 py-3 outline-none bg-transparent">
                                    <option value="CASA">Casa</option>
                                    <option value="DEPARTAMENTO">Departamento</option>
                                    <option value="PROYECTO">Proyecto</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase">Modalidad</label>
                                <select value={propiedad.modalidad} onChange={e => setPropiedad({ ...propiedad, modalidad: e.target.value })} className="w-full border-b-2 border-gray-200 py-3 outline-none bg-transparent">
                                    <option value="VENTA">Venta</option>
                                    <option value="ALQUILER">Alquiler</option>
                                </select>
                            </div>
                        </div>

                        {error && <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium">{error}</div>}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-xl transition-all active:scale-[0.98] disabled:bg-gray-300 font-bold text-lg"
                        >
                            {loading ? 'Procesando...' : (id ? 'Guardar Cambios' : 'Publicar Ahora')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminPropiedad;