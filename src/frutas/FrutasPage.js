import React, { useState, useEffect } from 'react';
import api from '../utils/api'; // Importa a configuração do axios

const FrutasPage = () => {
  // Estado para armazenar a lista de frutas
  const [frutas, setFrutas] = useState([]);

  // Função para buscar frutas com GET /frutas
  const fetchFrutas = async () => {
    try {
      const response = await api.get('/frutas');
      setFrutas(response.data); // Atualiza o estado com os dados recebidos
    } catch (error) {
      console.error('Erro ao buscar frutas:', error);
    }
  };

  // Função para deletar fruta com DELETE /frutas/{id}
  const deleteFruta = async (id) => {
    try {
      await api.delete(`/frutas/${id}`);
      // Após deletar, recarrega a lista de frutas
      fetchFrutas();
    } catch (error) {
      console.error('Erro ao deletar fruta:', error);
    }
  };

  // useEffect para carregar dados ao abrir a página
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
          {/* Usa map() para listar frutas */}
          {frutas.map((fruta) => (
            <tr key={fruta.id}>
              <td>{fruta.id}</td>
              <td>{fruta.nome}</td>
              <td>
                {/* Botão "X" para deletar cada fruta */}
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