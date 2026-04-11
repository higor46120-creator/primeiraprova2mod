import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; 
import NovaPage from './nova/NovaPage'; 
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
       
        <nav>
          <ul>
            <li>
              <Link to="/">Nova</Link> 
            </li>
            <li>
              <Link to="/frutas">Frutas</Link> 
            </li>
          </ul>
        </nav>

   
        <Routes>
          <Route path="/" element={<NovaPage />} /> 
          <Route path="/frutas" element={<FrutasPage />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
