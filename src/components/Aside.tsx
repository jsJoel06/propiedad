import React from 'react'

interface AsideProps {
    tipo: string;
    setTipo: (val: string) => void;
    precioMin: string;
    setPrecioMin: (val: string) => void;
    precioMax: string;
    setPrecioMax: (val: string) => void;
    habitaciones: string;
    setHabitaciones: (val: string) => void;
    banos: string;
    setBanos: (val: string) => void;
    ciudad: string;
    setCiudad: (val: string) => void;
    // Nueva prop para manejar la moneda
    moneda: 'USD' | 'DOP'; 
}

function Aside({
  tipo, setTipo,
  precioMin, setPrecioMin,
  precioMax, setPrecioMax,
  habitaciones, setHabitaciones,
  banos, setBanos,
  ciudad, setCiudad,
  moneda // Recibimos la moneda actual
}: AsideProps) {

  const limpiarFiltros = () => {
    setTipo('')
    setPrecioMin('')
    setPrecioMax('')
    setHabitaciones('')
    setBanos('')
    setCiudad('')
  }

  // Símbolo dinámico según la moneda
  const simbolo = moneda === 'USD' ? 'US$' : 'RD$';

  return (
    <aside className="w-80 p-6 bg-white rounded-3xl shadow-sm border border-gray-100 h-fit sticky top-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-gray-800">Filtros</h2>
        <span className="text-[10px] font-black bg-blue-100 text-blue-600 px-2 py-1 rounded-md uppercase tracking-tighter">
            Precios en {moneda}
        </span>
      </div>

      {/* Modalidad */}
      <div className="mb-8">
        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Operación</p>
        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-50 rounded-2xl border border-gray-100">
          <button
            onClick={() => setTipo(tipo === 'ALQUILER' ? '' : 'ALQUILER')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300
              ${tipo === 'ALQUILER' ? 'bg-white text-blue-600 shadow-md scale-105' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Alquiler
          </button>
          <button
            onClick={() => setTipo(tipo === 'VENTA' ? '' : 'VENTA')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300
              ${tipo === 'VENTA' ? 'bg-white text-blue-600 shadow-md scale-105' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Venta
          </button>
        </div>
      </div>

      {/* Ciudad */}
      <div className="mb-8">
        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Ubicación</p>
        <div className="relative">
            <span className="absolute left-4 top-3 text-gray-400">📍</span>
            <input
                type="text"
                placeholder="Ciudad o sector..."
                value={ciudad}
                onChange={e => setCiudad(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium"
            />
        </div>
      </div>

      {/* Rango de Precio Dinámico */}
      <div className="mb-8">
        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Rango de Precio ({simbolo})</p>
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
                type="number"
                placeholder="Mín"
                value={precioMin}
                onChange={e => setPrecioMin(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            />
          </div>
          <span className="text-gray-300 font-bold">-</span>
          <div className="relative flex-1">
            <input
                type="number"
                placeholder="Máx"
                value={precioMax}
                onChange={e => setPrecioMax(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Selects de Hab y Baños */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div>
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Hab.</p>
          <div className="relative">
            <select
                value={habitaciones}
                onChange={e => setHabitaciones(e.target.value)}
                className="w-full appearance-none px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer"
            >
                <option value="">Cualquiera</option>
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+ dorms</option>)}
            </select>
            <div className="absolute right-4 top-3.5 pointer-events-none text-gray-400 text-xs">▼</div>
          </div>
        </div>
        <div>
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Baños</p>
          <div className="relative">
            <select
                value={banos}
                onChange={e => setBanos(e.target.value)}
                className="w-full appearance-none px-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer"
            >
                <option value="">Cualquiera</option>
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+ baños</option>)}
            </select>
            <div className="absolute right-4 top-3.5 pointer-events-none text-gray-400 text-xs">▼</div>
          </div>
        </div>
      </div>

      <button
        onClick={limpiarFiltros}
        className="w-full py-4 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 font-bold text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all duration-300 border border-dashed border-gray-200 hover:border-red-200"
      >
        Limpiar filtros
      </button>
    </aside>
  )
}

export default Aside