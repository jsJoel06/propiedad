import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPropiedades } from '../service/propiedadesService'
import Header from '../components/Header'
import Aside from '../components/Aside'

function Propiedades() {
  const [propiedades, setPropiedades] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [tipo, setTipo] = useState('')
  const [precioMin, setPrecioMin] = useState('')
  const [precioMax, setPrecioMax] = useState('')
  const [habitaciones, setHabitaciones] = useState('')
  const [banos, setBanos] = useState('')
  const [ciudad, setCiudad] = useState('')

  const [moneda, setMoneda] = useState<'USD' | 'DOP'>('USD')
  const TASA_CAMBIO = 60;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await getPropiedades()
        setPropiedades(Array.isArray(response) ? response : response?.data ?? [])
      } catch (err) {
        setError('Error al cargar propiedades')
        setPropiedades([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const propiedadesFiltradas = propiedades.filter((prop: any) => {
    const precioParaComparar = moneda === 'DOP' ? prop.precio * TASA_CAMBIO : prop.precio;
    const cumpleTipo = tipo ? prop.modalidad === tipo : true
    const cumpleCiudad = ciudad ? prop.ciudad.toLowerCase().includes(ciudad.toLowerCase()) : true
    const cumplePrecioMin = precioMin ? precioParaComparar >= Number(precioMin) : true
    const cumplePrecioMax = precioMax ? precioParaComparar <= Number(precioMax) : true
    const cumpleHabitaciones = habitaciones ? prop.habitaciones >= Number(habitaciones) : true
    const cumpleBanos = banos ? prop.banos >= Number(banos) : true
    return cumpleTipo && cumpleCiudad && cumplePrecioMin && cumplePrecioMax && cumpleHabitaciones && cumpleBanos
  })

  return (
    <div className="min-h-screen bg-gray-100">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/70 z-50">
          <div className="h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <Header />

      <div className="flex container mx-auto mt-6 gap-6 px-4">
        <Aside
          tipo={tipo} setTipo={setTipo}
          precioMin={precioMin} setPrecioMin={setPrecioMin}
          precioMax={precioMax} setPrecioMax={setPrecioMax}
          habitaciones={habitaciones} setHabitaciones={setHabitaciones}
          banos={banos} setBanos={setBanos}
          ciudad={ciudad} setCiudad={setCiudad}
          moneda={moneda}
        />

        <main className="flex-1">
          {error && <p className="text-center text-red-500 mb-4">{error}</p>}

          <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">
              Resultados ({propiedadesFiltradas.length})
            </h2>

            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setMoneda('USD')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${moneda === 'USD' ? 'bg-white text-blue-600 shadow' : 'text-gray-400'}`}
              >
                USD
              </button>
              <button
                onClick={() => setMoneda('DOP')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${moneda === 'DOP' ? 'bg-white text-blue-600 shadow' : 'text-gray-400'}`}
              >
                DOP
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
            {propiedadesFiltradas.map((prop: any) => {
              const precioMostrar = moneda === 'DOP' ? prop.precio * TASA_CAMBIO : prop.precio;
              const fotoUrl = prop.fotos?.length > 0 
                ? `http://localhost:8080/uploads/${prop.fotos[0].url}` 
                : 'https://via.placeholder.com/400x300?text=Sin+Imagen';

              return (
                <Link to={`/propiedad/${prop.id}`} key={prop.id} className="block transition-transform hover:scale-[1.02]">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition hover:shadow-md">
                    <div className="relative">
                      <img
                        src={fotoUrl}
                        alt={prop.titulo}
                        className="w-full h-56 object-cover"
                        onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Error+de+Carga')}
                      />
                      <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                        {prop.modalidad}
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-800 truncate">{prop.titulo}</h3>
                      <p className="text-gray-500 text-sm flex items-center gap-1">📍 {prop.ciudad}</p>
                      <p className="mt-3 text-2xl font-black text-blue-600">
                        {moneda === 'USD' ? 'US$' : 'RD$'} {precioMostrar?.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-50 text-gray-600">
                        <div className="flex items-center gap-1 text-sm">
                          <span className="font-bold">{prop.habitaciones}</span> Hab
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <span className="font-bold">{prop.banos}</span> Baños
                        </div>
                        <div className="ml-auto text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase font-semibold">
                          {prop.tipo}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Propiedades;