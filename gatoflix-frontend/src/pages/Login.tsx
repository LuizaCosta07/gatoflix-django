import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Cat, Loader2 } from 'lucide-react';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isLoading } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            setError('Falha no login. Verifique suas credenciais.');
        }
    };

    return (
        <div className="min-h-screen bg-black/90 flex items-center justify-center relative">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 opacity-50"
                style={{
                    backgroundImage: 'url("https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />

            <div className="relative z-10 w-full max-w-md p-12 bg-black/75 rounded-lg shadow-2xl">
                <div className="flex items-center gap-2 mb-8">
                    <Cat className="w-10 h-10 text-netflix-red" />
                    <span className="text-3xl font-bold text-netflix-red tracking-tighter">GatoFlix</span>
                </div>

                <h1 className="text-3xl font-bold text-white mb-8">Entrar</h1>

                {error && (
                    <div className="bg-orange-500/20 border border-orange-500 text-orange-500 p-3 rounded mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-[#333] text-white rounded px-4 py-4 focus:outline-none focus:bg-[#454545]"
                            placeholder="Nome de usuário"
                            required
                        />
                    </div>

                    <div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#333] text-white rounded px-4 py-4 focus:outline-none focus:bg-[#454545]"
                            placeholder="Senha"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-netflix-red text-white font-bold py-3 rounded hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Entrar'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm mb-4">
                        Novo no GatoFlix?
                    </p>
                    <Link
                        to="/register"
                        className="block w-full bg-gray-700 text-white font-bold py-3 rounded hover:bg-gray-600 transition-colors"
                    >
                        Criar uma conta grátis
                    </Link>
                </div>
            </div>
        </div>
    );
}
