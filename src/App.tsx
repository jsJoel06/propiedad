import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

// Tus imports de páginas
import Propiedades from './pages/Propiedades';
import Login from './pages/Login';
import DashboardAdmin from './pages/DashboardAdmin';
import AdminPropiedad from './pages/AdminPropiedad';
import DetallePropiedad from './pages/DetallePropiedad';



function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
      

        <div className="container mx-auto py-6">
          <Routes>
            {/* RUTA PÚBLICA */}
            <Route path="/" element={<Propiedades />} />
            
            {/* LOGIN */}
            <Route path='/login-admin' element={<Login setIsAuthenticated={setIsAuthenticated} />} />
            
            {/* PANEL DE TABLA */}
            <Route 
              path="/listar" 
              element={isAuthenticated ? <DashboardAdmin /> : <Navigate to="/login-admin" />} 
            />

            {/* FORMULARIO: CREAR */}
            <Route 
              path="/nuevo" 
              element={isAuthenticated ? <AdminPropiedad /> : <Navigate to="/login-admin" />} 
            />

            {/* FORMULARIO: EDITAR (Coincide con el Link en DashboardAdmin) */}
            <Route 
              path="/admin/:id" 
              element={isAuthenticated ? <AdminPropiedad /> : <Navigate to="/login-admin" />} 
            />

            <Route path='/propiedad/:id' element={<DetallePropiedad/>}/>

            {/* REDIRECCIÓN POR DEFECTO */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;