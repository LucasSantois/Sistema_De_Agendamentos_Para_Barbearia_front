import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ nome: '', email: '', senha: '', telefone: '' });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const res = await api.post('/login', { email: formData.email, senha: formData.senha });
                login(res.data.token, res.data.user);
                navigate('/home');
            } else {
                await api.post('/register', formData);
                alert('Cadastro realizado! Faça login.');
                setIsLogin(true);
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Erro ao processar');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
            <h2>{isLogin ? 'Login' : 'Cadastro'}</h2>
            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Nome"
                        value={formData.nome}
                        onChange={(e) => setFormData({...formData, nome: e.target.value})}
                        style={{ width: '100%', margin: '10px 0', padding: '10px' }}
                        required
                    />
                )}
                <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    style={{ width: '100%', margin: '10px 0', padding: '10px' }}
                    required
                />
                <input
                    type="password"
                    placeholder="Senha"
                    value={formData.senha}
                    onChange={(e) => setFormData({...formData, senha: e.target.value})}
                    style={{ width: '100%', margin: '10px 0', padding: '10px' }}
                    required
                />
                {!isLogin && (
                    <input
                        type="tel"
                        placeholder="Telefone"
                        value={formData.telefone}
                        onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                        style={{ width: '100%', margin: '10px 0', padding: '10px' }}
                    />
                )}
                <button type="submit" style={{ width: '100%', padding: '10px', background: '#333', color: 'white', border: 'none' }}>
                    {isLogin ? 'Entrar' : 'Cadastrar'}
                </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '10px', cursor: 'pointer', color: '#666' }} onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Criar conta' : 'Já tenho conta'}
            </p>
        </div>
    );
};

export default Login;