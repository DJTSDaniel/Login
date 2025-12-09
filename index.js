import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import BootstrapReact from './src/componentes/BootstrapReact.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

class Aplicacion extends React.Component {
  render() {
    return (
      <BrowserRouter>
        <BootstrapReact />
      </BrowserRouter>
    );
  }
}

const root = createRoot(document.getElementById('raiz'));
root.render(<Aplicacion />);