import React, { useState } from 'react';
import VendedorModule from './components/VendedorModule';
import StockModule from './components/StockModule';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('vendedores');

  return (
    <div className="App">
      <header className="app-header">
        <h1>
          <i className="fas fa-store"></i>
          GestorPro - Control Empresarial
        </h1>
        <p className="subtitle">Administra tu equipo comercial y supervisa el inventario</p>
      </header>
      
      <nav className="navigation">
        <button 
          className={`nav-button ${activeTab === 'vendedores' ? 'active' : ''}`}
          onClick={() => setActiveTab('vendedores')}
        >
          <i className="fas fa-users"></i>
          Vendedores
        </button>
        <button 
          className={`nav-button ${activeTab === 'stock' ? 'active' : ''}`}
          onClick={() => setActiveTab('stock')}
        >
          <i className="fas fa-boxes"></i>
          Stock
        </button>
      </nav>
      
      <main className="main-content">
        <div className="container">
          {activeTab === 'vendedores' && <VendedorModule />}
          {activeTab === 'stock' && <StockModule />}
        </div>
      </main>
      
      <footer className="app-footer">
        <p>&copy; 2024 GestorPro - Solución empresarial integral</p>
      </footer>
    </div>
  );
}

export default App;
