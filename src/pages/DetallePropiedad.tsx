import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getById } from '../service/propiedadesService'; 
import Header from '../components/Header';

function DetallePropiedad() {
    const { id } = useParams();
    const [prop, setProp] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    
    // --- ESTADO PARA LA FOTO SELECCIONADA ---
    const [fotoPrincipal, setFotoPrincipal] = useState<string>("");

    useEffect(() => {
        const fetchDetalle = async () => {
            try {
                const data = await getById(id);
                setProp(data);
                // Si la propiedad tiene fotos, ponemos la primera como principal por defecto
                if (data.fotos && data.fotos.length > 0) {
                    setFotoPrincipal(data.fotos[0].url);
                }
            } catch (err) {
                console.error("Error al cargar detalle", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDetalle();
    }, [id]);

    if (loading) return <div className="h-screen flex items-center justify-center font-bold text-blue-600">Cargando detalles...</div>;
    if (!prop) return <div className="text-center mt-20 font-bold">Propiedad no encontrada</div>;

    const telefono = "8496241876"; 
    const textoMensaje = `Hola, estoy interesado en la propiedad: "${prop.titulo}". Solicito más información.`;
    const whatsappUrl = `https://wa.me/${telefono}?text=${encodeURIComponent(textoMensaje)}`;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <Header />
            <div className="max-w-6xl mx-auto p-6">
                <Link to="/" className="text-blue-600 font-bold mb-6 inline-block hover:underline transition-all">
                    ← Volver al listado
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-[2.5rem] p-10 shadow-xl shadow-gray-200/50">
                    
                    {/* SECCIÓN DE GALERÍA */}
                    <div className="space-y-4">
                        <div className="relative group">
                            <img 
                                src={fotoPrincipal 
                                    ? `http://localhost:8080/uploads/${fotoPrincipal}` 
                                    : 'https://via.placeholder.com/600x400?text=Sin+Imagen'} 
                                alt={prop.titulo}
                                className="w-full h-[450px] object-cover rounded-[2rem] shadow-2xl transition-all duration-500"
                                onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Error+al+cargar')}
                            />
                            <div className="absolute top-6 left-6">
                                <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-6 py-2 rounded-full text-xs font-black uppercase shadow-sm">
                                    {prop.modalidad}
                                </span>
                            </div>
                        </div>

                        {/* MINIATURAS (Más de una foto) */}
                        {prop.fotos && prop.fotos.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                {prop.fotos.map((f: any, index: number) => (
                                    <button 
                                        key={f.id || index}
                                        onClick={() => setFotoPrincipal(f.url)}
                                        className={`flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                                            fotoPrincipal === f.url ? 'border-blue-600 scale-105' : 'border-transparent opacity-70'
                                        }`}
                                    >
                                        <img 
                                            src={`http://localhost:8080/uploads/${f.url}`} 
                                            className="w-full h-full object-cover"
                                            alt={`Miniatura ${index}`} 
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Información (Mantenemos tu estilo anterior) */}
                    <div className="flex flex-col justify-center space-y-8">
                        <div>
                            <h1 className="text-5xl font-black text-gray-900 leading-tight mb-4">{prop.titulo}</h1>
                            <p className="text-2xl text-gray-400 flex items-center gap-2 font-medium">
                                <span className="text-blue-500">📍</span> {prop.ciudad}
                            </p>
                        </div>
                        
                        <div className="text-5xl font-black text-blue-600 tracking-tight">
                            US$ {prop.precio?.toLocaleString()}
                        </div>

                        <div className="grid grid-cols-3 gap-6 py-8 border-y border-gray-100">
                            <div className="text-center border-r border-gray-100">
                                <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest mb-1">Habitaciones</p>
                                <p className="text-3xl font-bold text-gray-800">🛏 {prop.habitaciones}</p>
                            </div>
                            <div className="text-center border-r border-gray-100">
                                <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest mb-1">Baños</p>
                                <p className="text-3xl font-bold text-gray-800">🚿 {prop.banos}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest mb-1">Tipo</p>
                                <p className="text-3xl font-bold text-gray-800">🏠 {prop.tipo}</p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-2xl">
                            <h3 className="text-lg font-black text-gray-800 mb-2 uppercase tracking-tight">Descripción</h3>
                            <p className="text-gray-600 leading-relaxed text-lg italic">
                                "{prop.descripcion || "Esta propiedad es una excelente oportunidad."}"
                            </p>
                        </div>

                        <a 
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-6 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl shadow-2xl shadow-green-200 transition-all flex items-center justify-center gap-4 text-xl uppercase tracking-wider active:scale-95"
                        >
                            {/* SVG de Whatsapp... */}
                            Contactar Asesor
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DetallePropiedad;