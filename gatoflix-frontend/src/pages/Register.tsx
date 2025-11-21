import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';
import { Cat, Loader2 } from 'lucide-react';

export default function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }

        setIsLoading(true);
        try {
            const response = await api.post('/auth/register/', {
                username,
                email,
                password,
                password_confirm: confirmPassword
            });
            const { user, access } = response.data;

            localStorage.setItem('token', access);
            localStorage.setItem('user', JSON.stringify(user));

            navigate('/');
        } catch (err: any) {
            if (err.response?.data) {
                const errors = err.response.data;
                const errorMessages = Object.entries(errors)
                    .map(([field, messages]: [string, any]) => {
                        if (Array.isArray(messages)) {
                            return messages.join(' ');
                        }
                        return messages;
                    })
                    .join(' ');
                setError(errorMessages || 'Falha ao criar conta. Tente novamente.');
            } else {
                setError('Falha ao criar conta. Tente novamente.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black/90 flex items-center justify-center relative">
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

                <h1 className="text-3xl font-bold text-white mb-8">Criar Conta</h1>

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
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#333] text-white rounded px-4 py-4 focus:outline-none focus:bg-[#454545]"
                            placeholder="Email"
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
                        <p className="text-xs text-gray-400 mt-2">
                            Mínimo 8 caracteres, com letra maiúscula, minúscula e número
                        </p>
                    </div>

                    <div>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-[#333] text-white rounded px-4 py-4 focus:outline-none focus:bg-[#454545]"
                            placeholder="Confirmar Senha"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-netflix-red text-white font-bold py-3 rounded hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Cadastrar'}
                    </button>
                </form>

                <div className="mt-8 text-gray-400 text-sm text-center">
                    Já tem uma conta?{' '}
                    <Link to="/login" className="text-white hover:underline">
                        Entrar agora
                    </Link>
                </div>
            </div>
        </div>
    );
}
