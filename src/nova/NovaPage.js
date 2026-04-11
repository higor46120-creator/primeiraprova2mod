import React, { useState } from 'react';
import api from '../utils/api'; // Importa a configuração do axios
import Input from './components/Input'; // Componente Input reutilizável
import Button from './components/Button'; // Componente Button reutilizável

// Página para adicionar uma nova fruta
const NovaPage = () => {
  // Estado para armazenar o nome da fruta digitado no formulário
  const [nomeFruta, setNomeFruta] = useState('');

  // Função para atualizar o estado ao digitar no input
  const handleInputChange = (e) => {
    setNomeFruta(e.target.value);
  };

  // Função para enviar os dados via POST para /frutas
  const handleSubmit = async (e) => {
    e.preventDefault(); // Previne o comportamento padrão do formulário
    try {
      // Envia a requisição POST com o nome da fruta para a API
      await api.post('/frutas', { nome: nomeFruta });
      // Limpa o campo após o envio bem-sucedido
      setNomeFruta('');
      alert('Fruta adicionada com sucesso!');
    } catch (error) {
      console.error('Erro ao adicionar fruta:', error);
      alert('Erro ao adicionar fruta.');
    }
  };

  return (
    <div>
      <h1>Adicionar Nova Fruta</h1>
      <form onSubmit={handleSubmit}>
        {/* Componente Input reutilizável com props necessárias */}
        <Input
          type="text"
          placeholder="Digite o nome da fruta"
          value={nomeFruta}
          onChange={handleInputChange}
        />
        {/* Componente Button reutilizável para enviar o formulário */}
        <Button text="Adicionar Fruta" onClick={handleSubmit} />
      </form>
    </div>
  );
};

export default NovaPage;