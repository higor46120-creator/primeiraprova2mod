import React, { useState, useEffect } from 'react';
import api from '../utils/api'; 

const FrutasPage = () => {
  
  const [frutas, setFrutas] = useState([]);

  const fetchFrutas = async () => {
    try {
      const response = await api.get('/frutas');
      setFrutas(response.data);
    } catch (error) {
      console.error('Erro ao buscar frutas:', error);
    }
  };

 
  const deleteFruta = async (id) => {
    try {
      await api.delete(`/frutas/${id}`);
     
    } catch (error) {
      console.error('Erro ao deletar fruta:', error);
    }
  };

  
  useEffect(() => {
    fetchFrutas();
  }, []);

  return (
    <div>
      <h1>Lista de Frutas</h1>
     
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          
          {frutas.map((fruta) => (
            <tr key={fruta.id}>
              <td>{fruta.id}</td>
              <td>{fruta.nome}</td>
              <td>
                
                <button onClick={() => deleteFruta(fruta.id)}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FrutasPage;