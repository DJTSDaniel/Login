import React from "react";
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Login from "./Login.jsx";
import Administrator from "./Administrator.jsx";
import ErrorLogin from "./ErrorLogin.jsx";

class BootstrapReact extends React.Component {
  render() {
    return (
      <div>
        <div className="container-fluid p-5 bg-primary text-white text-center">
          <h1>SISTEMA DE AUTENTICACIÓN</h1>
          <p className="mb-0">Tecnologías para el Desarrollo de Aplicaciones Web</p>
        </div>
        <div className="container mt-5">
          <div className="row">
            <div className="col-sm-12">
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/administrator" element={<Administrator />} />
                <Route path="/errorlogin" element={<ErrorLogin />} /> 
              </Routes>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default BootstrapReact;