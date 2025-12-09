import React from "react";
import { Navigate } from "react-router-dom";
import Swal from 'sweetalert2';

class Login extends React.Component {
  constructor() {
    super();
    this.state = {
      condition: false,
      tipousuario: '',
      usuario: '',
      password: '',
      loading: false,
      redirectError: false
    };
  }

  // Manejar cambios en los inputs
  handleChange = (e) => {
    this.setState({
      [e.target.id]: e.target.value
    });
  }
  // Fin manejar los cambios en los inputs

  // Limpiar formulario
  limpiarFormulario = () => {
    this.setState({
      usuario: '',
      password: ''
    });
  }
  //Fin limpiar Formulario

  // Validar credenciales con tu servlet
   validar = () => {
    const { usuario, password } = this.state;
    
    if (!usuario.trim() || !password.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor ingrese usuario y contraseña',
        confirmButtonColor: '#3085d6'
      });
      return;
    }

    this.setState({ loading: true });

    fetch('http://localhost:8080/Login?User='+usuario+'&password='+password+'') // Coneccion con la base de Datos

      .then(response => response.json())
      .then(data => {
        this.setState({ loading: false });
        
        if (data.status === "yes") {
          Swal.fire({
            icon: 'success',
            title: '¡ACCESO CONCEDIDO!',
            text: `Bienvenido ${usuario}`,
            timer: 2000,
            showConfirmButton: false,
            background: '#d4edda',
            color: '#155724'
          }).then(() => {
            this.setState({ 
              condition: true, 
              tipousuario: data.tipo 
            });
          });
        } else {
           Swal.fire({
          icon: 'error',
          title: 'ACCESO DENEGADO',
          text: 'Usuario o contraseña incorrectos',
          confirmButtonText: 'Entendido',
          confirmButtonColor: '#d33',
          background: '#f8d7da',
          color: '#721c24'
        }).then((result) => {
          if (result.isConfirmed || result.dismiss === Swal.DismissReason.timer) {
            // Aqui se redirige a la pagina de error
            this.setState({ redirectError: true });
          }
        });
        
        // También limpiar formulario
        this.limpiarFormulario();
      }
      })
      .catch(error => {
        this.setState({ loading: false });
        console.error('Error:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error de conexión',
          text: 'No se pudo conectar con el servidor. Verifica que el backend esté ejecutándose.',
          confirmButtonColor: '#6c757d'
        });
        this.limpiarFormulario();
      });
  } // Fin Validar

  // Manejar tecla Enter
  handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      this.validar();
    }
  }

 

  render() {
    const { condition, tipousuario, usuario, password, loading } = this.state;

      if (this.state.redirectError) {
        return <Navigate to="/errorlogin" />;
      }
    // Redirigir si es administrador
    if (condition && tipousuario === "administrador") {
      return <Navigate to='/administrator' />;
    }

    return (
      <div className="container">
        <div className="row justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0" style={{ 
              borderRadius: '15px',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="card-header bg-primary text-white text-center py-4" style={{ borderTopLeftRadius: '15px', borderTopRightRadius: '15px' }}>
                <h3 className="mb-0">
                  <i className="fas fa-lock me-2"></i>
                  SISTEMA DE LOGIN
                </h3>
                <p className="mb-0 mt-2">Ingrese sus credenciales</p>
              </div>
              
              <div className="card-body p-4 p-md-5">
                <div className="form-group mb-4">
                  <label htmlFor="usuario" className="form-label fw-bold">
                    <i className="fas fa-user me-2"></i>Usuario
                  </label>
                  <input 
                    type="text" 
                    id="usuario" 
                    className="form-control form-control-lg"
                    placeholder="Ejemplo: admin"
                    value={usuario}
                    onChange={this.handleChange}
                    onKeyPress={this.handleKeyPress}
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group mb-4">
                  <label htmlFor="password" className="form-label fw-bold">
                    <i className="fas fa-key me-2"></i>Contraseña
                  </label>
                  <input 
                    type="password" 
                    id="password" 
                    className="form-control form-control-lg"
                    placeholder="Ingrese su contraseña"
                    value={password}
                    onChange={this.handleChange}
                    onKeyPress={this.handleKeyPress}
                    disabled={loading}
                  />
                  
                  <small className="text-muted mt-1 d-block"> // 
                    Usuario demo: <strong>admin</strong> | Contraseña: <strong>1234</strong>
                  </small>
                </div>
                
                <button
                  className="btn btn-primary btn-lg w-100 py-3"
                  onClick={this.validar}
                  disabled={loading}
                  style={{ fontSize: '1.1rem' }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      VERIFICANDO...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sign-in-alt me-2"></i>
                      INICIAR SESIÓN
                    </>
                  )}
                </button>
                
                <div className="text-center mt-4">
                  <small className="text-muted">
                    Sistema desarrollado para ESCOM - IPN
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;