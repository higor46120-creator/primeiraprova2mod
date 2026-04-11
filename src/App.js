import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; // Importa componentes do react-router-dom
import NovaPage from './nova/NovaPage'; // Página para adicionar nova fruta
import FrutasPage from './frutas/FrutasPage'; // Página para listar frutas
import './App.css';

// Componente principal da aplicação com roteamento
function App() {
  return (
    <Router>
      <div className="App">
        {/* Menu de navegação com links para as rotas */}
        <nav>
          <ul>
            <li>
              <Link to="/">Nova</Link> {/* Link para a rota "/" - NovaPage */}
            </li>
            <li>
              <Link to="/frutas">Frutas</Link> {/* Link para a rota "/frutas" - FrutasPage */}
            </li>
          </ul>
        </nav>

        {/* Configuração das rotas da aplicação */}
        <Routes>
          <Route path="/" element={<NovaPage />} /> {/* Rota para adicionar frutas */}
          <Route path="/frutas" element={<FrutasPage />} /> {/* Rota para listar frutas */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
