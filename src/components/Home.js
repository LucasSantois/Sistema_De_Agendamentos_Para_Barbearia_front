import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
    const [barbeiros, setBarbeiros] = useState([]);
    const [servicos, setServicos] = useState([]);
    const [selectedBarbeiro, setSelectedBarbeiro] = useState(null);
    const [selectedServico, setSelectedServico] = useState(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [availableTimes, setAvailableTimes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/barbeiros').then(res => setBarbeiros(res.data));
        api.get('/servicos').then(res => setServicos(res.data));
    }, []);

    useEffect(() => {
        if (selectedBarbeiro && selectedDate) {
            api.get(`/horarios-disponiveis?barbeiro_id=${selectedBarbeiro}&data=${selectedDate}`)
                .then(res => setAvailableTimes(res.data));
        }
    }, [selectedBarbeiro, selectedDate]);

    const handleAgendar = () => {
        if (!selectedBarbeiro || !selectedServico || !selectedDate || !selectedTime) {
            alert('Preencha todos os campos');
            return;
        }
        
        const agendamentoData = {
            barbeiro_id: selectedBarbeiro,
            servico_id: selectedServico,
            data_hora: `${selectedDate}T${selectedTime}:00`,
            forma_pagamento: 'loja' // Default, pode mudar na tela de pagamento
        };
        
        // Salvar no localStorage para usar na tela de pagamento
        localStorage.setItem('agendamentoPendente', JSON.stringify(agendamentoData));
        navigate('/pagamento');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style = {{ textAlign: 'center',fontFamily:'arial' }}>BarbeariaFull</h1>
            <h2 style ={{fontFamily: 'arial'}}>Agende seu Corte</h2>
            
            {/* Seleção de Barbeiro */}
            <section style={{ margin: '20px 0' }}>
                <h3 style ={{fontFamily: 'arial'}}>. Escolha o Barbeiro</h3>
                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    {barbeiros.map(barbeiro => (
                        <div 
                            key={barbeiro.id}
                            onClick={() => setSelectedBarbeiro(barbeiro.id)}
                            style={{
                                padding: '20px',
                                border: selectedBarbeiro === barbeiro.id ? '3px solid #333' : '1px solid #ddd',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                textAlign: 'center',
                                minWidth: '190px'
                            }}
                        >
                            <img 
                                        src={barbeiro.foto}
                                        alt={barbeiro.nome}
                                        style={{
                                            width: '110px',
                                            height: '115px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            margin: '0 auto 1px'
                                        }}
                                        />
                            <h4>{barbeiro.nome}</h4>
                            <p>{barbeiro.especialidade}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Seleção de Serviço */}
            <section style={{ margin: '20px 0' }}>
                <h3 style ={{fontFamily: 'arial'}}>. Escolha o Serviço</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    {servicos.map(servico => (
                        <div 
                            key={servico.id}
                            onClick={() => setSelectedServico(servico.id)}
                            style={{
                                padding: '15px',
                                border: selectedServico === servico.id ? '3px solid #333' : '1px solid #ddd',
                                borderRadius: '10px',
                                cursor: 'pointer'
                            }}
                        >
                            <img
                                src={servico.foto}
                                alt={servico.nome}
                                style={{
                                    width: '100%',
                                    height: '250px',
                                    objectFit: 'cover',
                                    borderRadius: '10px',
                                    marginBottom: '10px'
                                }}
                                />
                            <h4>{servico.nome}</h4>
                            <p>{servico.descricao}</p>
                            <p style={{ fontWeight: 'bold', color: '#333' }}>R$ {servico.preco}</p>
                            <small>{servico.duracao_minutos} minutos</small>
                        </div>
                    ))}
                </div>
            </section>

            {/* Seleção de Data e Hora */}
            <section style={{ margin: '20px 0' }}>
                <h3 style ={{fontFamily: 'arial'}}>. Escolha Data e Hora</h3>
                <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    style={{ padding: '10px', marginRight: '10px', fontSize: '16px' }}
                />
                
                {availableTimes.length > 0 && (
                    <div style={{ marginTop: '15px' }}>
                        <p style ={{fontFamily: 'arial'}}>Horários disponíveis:</p>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                            {availableTimes.map(time => (
                                <button
                                    key={time}
                                    onClick={() => setSelectedTime(time)}
                                    style={{
                                        padding: '10px 20px',
                                        border: selectedTime === time ? '2px solid #333' : '1px solid #ddd',
                                        background: selectedTime === time ? '#333' : 'white',
                                        color: selectedTime === time ? 'white' : 'black',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            <button 
                onClick={handleAgendar}
                style={{
                    width: '100%',
                    padding: '15px',
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    fontSize: '18px',
                    cursor: 'pointer',
                    marginTop: '20px',
                    fontFamily: 'arial'
                }}
            >
                Continuar para Pagamento
            </button>
        </div>
    );
};

export default Home;