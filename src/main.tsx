import React from 'react';
import ReactDOM from 'react-dom/client';
import HermesStockPage from './pages/index';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <HermesStockPage />
  </React.StrictMode>
);
