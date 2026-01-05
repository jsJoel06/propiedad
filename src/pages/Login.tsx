import React, { useState } from 'react';
import { postLogin, postRegister } from '../service/authService';
import inImage from '/in.jpg'
import { useNavigate } from 'react-router-dom';

// Agregamos la interfaz para recibir la función de autenticación
interface LoginProps {
    setIsAuthenticated: (value: boolean) => void;
}

function Login({ setIsAuthenticated }: LoginProps) {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                await postLogin(email, password);
                
                // --- CAMBIOS CLAVE AQUÍ ---
                setIsAuthenticated(true); // 1. Marcamos como autenticado
                alert('Login exitoso');
                navigate('/listar');      // 2. Redirigimos con / para evitar rutas relativas rotas
                // --------------------------
                
            } else {
                await postRegister(email, password);
                alert('Registro exitoso, ahora puedes iniciar sesión');
                setIsLogin(true); // Cambiamos a modo login para que entre
            }
        } catch (err) {
            console.error('Error en la autenticación:', err);
            setError('Credenciales inválidas o error de conexión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit}
                className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'
            >
                <img
                    src={inImage}
                    alt="Logo"
                    className="w-[150px] h-[100px] object-contain mx-auto mb-4"
                />

                <h2 className='text-center text-2xl font-semibold mb-6'>
                    {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                </h2>

                <div className='mb-4'>
                    <label className='mb-1 text-s font-normal text-gray-700'>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        className='w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </div>
                
                <div className='mb-4'>
                    <label className='mb-1 text-s font-normal text-gray-700'>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        className='w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </div>

                {error && <p className='text-red-600 text-sm mb-4'>{error}</p>}

                <button 
                    type="submit" 
                    disabled={loading}
                    className='bg-blue-600 text-white rounded-md w-full py-2 text-sm hover:bg-blue-700 cursor-pointer transition-colors disabled:bg-blue-300'
                >
                    {loading ? 'Cargando...' : (isLogin ? 'Entrar' : 'Registrarse')}
                </button>

                <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                    <button 
                        type="button" // Importante: que no sea submit
                        onClick={() => setIsLogin(!isLogin)} 
                        className='text-blue-500 text-sm hover:underline cursor-pointer'
                    >
                        {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Login;