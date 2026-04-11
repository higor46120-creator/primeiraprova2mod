import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; // Importa componentes do react-router-dom
import NovaPage from './nova/NovaPage'; // Página para adicionar nova fruta
import FrutasPage from './frutas/FrutasPage'; // Página para listar frutas
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Menu com links para as rotas */}
        <nav>
          <ul>
            <li>
              <Link to="/">Nova</Link> {/* Link para a rota "/" */}
            </li>
            <li>
              <Link to="/frutas">Frutas</Link> {/* Link para a rota "/frutas" */}
            </li>
          </ul>
        </nav>

        {/* Configuração das rotas */}
        <Routes>
          <Route path="/" element={<NovaPage />} /> {/* Rota para NovaPage */}
          <Route path="/frutas" element={<FrutasPage />} /> {/* Rota para FrutasPage */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
