import React, { useState } from 'react';
import api from '../utils/api'; 
import Input from './components/Input'; 
import Button from './components/Button'; 

const NovaPage = () => {

  const [nomeFruta, setNomeFruta] = useState('');

  
  const handleInputChange = (e) => {
    setNomeFruta(e.target.value);
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
     
      await api.post('/frutas', { nome: nomeFruta });
     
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
      
        <Input
          type="text"
          placeholder="Digite o nome da fruta"
          value={nomeFruta}
          onChange={handleInputChange}
        />
       
        <Button text="Adicionar Fruta" onClick={handleSubmit} />
      </form>
    </div>
  );
};

export default NovaPage;