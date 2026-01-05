import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { deletePropiedad } from '../service/adminService';

function DashboardAdmin() {
    const [propiedades, setPropiedades] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        cargarPropiedades();
    }, []);

  const cargarPropiedades = async () => {
    try {
        const res = await axios.get('http://localhost:8080/api/admin');
        
        // LOG DE CONTROL: Mira qué llega realmente en la consola
        console.log("Datos de la API:", res.data);

        // Si la data es un array, lo guardamos. Si no, ponemos un array vacío.
        setPropiedades(Array.isArray(res.data) ? res.data : []);
        
    } catch (err) {
        console.error("Error cargando propiedades", err);
        setPropiedades([]); // Evita que quede como undefined o null
    } finally {
        setLoading(false);
    }
};

    const handleEliminar = async (id: number) => {
        if (window.confirm("¿Estás seguro de eliminar esta propiedad?")) {
            try {
                await deletePropiedad(id);
                setPropiedades(propiedades.filter(p => p.id !== id));
            } catch (err) {
                alert("Error al eliminar");
            }
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-500 font-medium">Cargando panel...</p>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto my-10 p-6 bg-white rounded-3xl shadow-xl border border-gray-100">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-800">Panel de Control</h2>
                    <p className="text-gray-500">Gestiona tus anuncios de propiedades</p>
                </div>
                {/* BOTÓN NUEVO: Apunta a /nuevo según App.tsx */}
                <Link 
                    to="/nuevo" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
                    Nuevo Anuncio
                </Link>
            </div>
            
            <div className="overflow-hidden rounded-2xl border border-gray-100">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-400 uppercase text-[10px] tracking-widest">
                            <th className="p-5 font-black">Vista Previa</th>
                            <th className="p-5 font-black">Detalles</th>
                            <th className="p-5 font-black">Precio</th>
                            <th className="p-5 font-black text-center">Gestión</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {propiedades.map((p) => (
                            <tr key={p.id} className="hover:bg-blue-50/30 transition-colors">
                                <td className="p-5">
                                    {p.fotos && p.fotos.length > 0 ? (
                                        <img 
                                            src={`http://localhost:8080/uploads/${p.fotos[0].url}`} 
                                            alt="Miniatura" 
                                            className="w-20 h-14 object-cover rounded-xl border border-gray-200"
                                        />
                                    ) : (
                                        <div className="w-20 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-[10px] text-gray-400">Sin foto</div>
                                    )}
                                </td>
                                <td className="p-5">
                                    <div className="font-bold text-gray-800">{p.titulo}</div>
                                    <div className="text-xs text-gray-400 uppercase">{p.tipo} • {p.ciudad}</div>
                                </td>
                                <td className="p-5 text-blue-600 font-bold">
                                    ${Number(p.precio).toLocaleString()}
                                </td>
                                <td className="p-5">
                                    <div className="flex justify-center gap-2">
                                        {/* BOTÓN EDITAR: Apunta a /editar/:id para coincidir con App.tsx */}
                                        <Link 
                                            to={`/admin//${p.id}`}
                                            className="p-2.5 text-yellow-600 hover:bg-yellow-100 rounded-xl transition-all"
                                            title="Editar"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                        </Link>

                                        <button 
                                            onClick={() => handleEliminar(p.id)}
                                            className="p-2.5 text-red-600 hover:bg-red-100 rounded-xl transition-all"
                                            title="Eliminar"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default DashboardAdmin;