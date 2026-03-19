import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Pagamento = () => {
    const [agendamento, setAgendamento] = useState(null);
    const [formaPagamento, setFormaPagamento] = useState('loja');
    const [servico, setServico] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const dados = JSON.parse(localStorage.getItem('agendamentoPendente'));
        if (!dados) {
            navigate('/home');
            return;
        }
        setAgendamento(dados);
        
        // Buscar detalhes do serviço
        api.get('/servicos').then(res => {
            const serv = res.data.find(s => s.id === parseInt(dados.servico_id));
            setServico(serv);
        });
    }, []);

    const handleFinalizar = async () => {
        try {
            const dadosFinais = { ...agendamento, forma_pagamento: formaPagamento };
            await api.post('/agendamentos', dadosFinais);
            
            alert('Agendamento confirmado com sucesso!');
            localStorage.removeItem('agendamentoPendente');
            navigate('/home');
        } catch (error) {
            alert('Erro ao confirmar agendamento');
        }
    };

    // Gerar QR Code Pix simulado (em produção, use API do banco ou Mercado Pago)
    const gerarPix = () => {
        return `00020126580014BR.GOV.BCB.PIX0114+551199999999520400005303986540${servico?.preco.toFixed(2)}5802BR5913Barbearia6009Sao Paulo62070503***6304`;
    };

    if (!agendamento || !servico) return <div>Carregando...</div>;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style ={{fontFamily: 'arial'}}>Pagamento</h1>
            
            <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style ={{fontFamily: 'arial'}}>Resumo do Agendamento</h3>
                <p style ={{fontFamily: 'arial'}}><strong>Serviço:</strong> {servico.nome}</p>
                <p style ={{fontFamily: 'arial'}}><strong>Valor:</strong> R$ {servico.preco}</p>
                <p style ={{fontFamily: 'arial'}}><strong>Data:</strong> {new Date(agendamento.data_hora).toLocaleString('pt-BR')}</p>
            </div>

            <h3 style ={{fontFamily: 'arial'}}>Escolha a forma de pagamento:</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', margin: '20px 0', fontFamily: 'arial' }}>
                <label style={{ padding: '15px', border: formaPagamento === 'loja' ? '2px solid #333' : '1px solid #ddd', borderRadius: '10px', cursor: 'pointer' }}>
                    <input 
                        type="radio" 
                        name="pagamento" 
                        value="loja" 
                        checked={formaPagamento === 'loja'}
                        onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <strong> Pagar no Estabelecimento</strong>
                    <p style={{ margin: '5px 0 0 25px', color: '#666' }}>Pague presencialmente no dia do corte</p>
                </label>

                <label style={{ padding: '15px', border: formaPagamento === 'pix' ? '2px solid #333' : '1px solid #ddd', borderRadius: '10px', cursor: 'pointer' }}>
                    <input 
                        type="radio" 
                        name="pagamento" 
                        value="pix" 
                        checked={formaPagamento === 'pix'}
                        onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <strong> 💠 PIX</strong>
                    <p style={{ margin: '5px 0 0 25px', color: '#666' }}>Pagamento instantâneo com QR Code</p>
                </label>

                <label style={{ padding: '15px', border: formaPagamento === 'debito' ? '2px solid #333' : '1px solid #ddd', borderRadius: '10px', cursor: 'pointer' }}>
                    <input 
                        type="radio" 
                        name="pagamento" 
                        value="debito" 
                        checked={formaPagamento === 'debito'}
                        onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <strong> 💳 Cartão de Débito</strong>
                </label>

                <label style={{ padding: '15px', border: formaPagamento === 'credito' ? '2px solid #333' : '1px solid #ddd', borderRadius: '10px', cursor: 'pointer' }}>
                    <input 
                        type="radio" 
                        name="pagamento" 
                        value="credito" 
                        checked={formaPagamento === 'credito'}
                        onChange={(e) => setFormaPagamento(e.target.value)}
                    />
                    <strong> 💳 Cartão de Crédito</strong>
                </label>
            </div>

            {/* Área do PIX */}
            {formaPagamento === 'pix' && (
                <div style={{ textAlign: 'center', padding: '20px', background: '#e8f5e9', borderRadius: '10px', margin: '20px 0' }}>
                    <h4>Escaneie o QR Code</h4>
                    <div style={{ 
                        width: '200px', 
                        height: '200px', 
                        background: 'white', 
                        margin: '10px auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid #ddd'
                    }}>
                        {/* Aqui você integraria uma biblioteca de QR Code real */}
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '80px' }}>▣</div>
                            <small>QR Code PIX</small>
                        </div>
                    </div>
                    <p style={{ fontSize: '12px', wordBreak: 'break-all' }}>{gerarPix()}</p>
                    <button 
                        onClick={() => navigator.clipboard.writeText(gerarPix())}
                        style={{ marginTop: '10px', padding: '8px 16px' }}
                    >
                        Copiar código PIX
                    </button>
                </div>
            )}

            {/* Área de Cartão (simplificada - em produção use Stripe ou Mercado Pago) */}
            {(formaPagamento === 'debito' || formaPagamento === 'credito') && (
                <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '10px', margin: '20px 0' }}>
                    <h4 style ={{fontFamily: 'arial'}}>Dados do Cartão</h4>
                    <input type="text" placeholder="Número do cartão" style={{ width: '100%', padding: '10px', margin: '5px 0' }} />
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input type="text" placeholder="MM/AA" style={{ flex: 1, padding: '10px' }} />
                        <input type="text" placeholder="CVV" style={{ flex: 1, padding: '10px' }} />
                    </div>
                    <input type="text" placeholder="Nome no cartão" style={{ width: '100%', padding: '10px', margin: '5px 0' }} />
                    <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
                        * Em produção, integre com Stripe, Mercado Pago ou PagSeguro para processamento seguro
                    </p>
                </div>
            )}

            <button 
                onClick={handleFinalizar}
                style={{
                    width: '100%',
                    padding: '15px',
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    fontSize: '18px',
                    cursor: 'pointer'
                }}
            >
                {formaPagamento === 'loja' ? 'Confirmar Agendamento' : 'Pagar e Confirmar'}
            </button>
        </div>
    );
};

export default Pagamento;