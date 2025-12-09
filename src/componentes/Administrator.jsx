import React from "react";
import { Button, Container, Table, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

import axios from "axios";

class Administrator extends React.Component 
{

    state = {
        data: [],
        showAlert: false,
        alertText: ""
    }

    
    render() {
        const {showAlert, alertText } = this.state;        
        return (
            <Container 
            fluid 
            className="MarginContainer" 
            style={{
            minHeight: '100vh',
            backgroundImage: 'url("acierto.png")', // ← IMAGEN DE ÉXITO
            backgroundSize: '300px 300px',
            backgroundPosition: 'center',
             backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed'
        }}
            >
                <h1 className="AlignCenter" > Welcome: admin </h1>
                <h2 className="AlignCenter" > CREAR, ALTAS, BAJAS Y CAMBIOS </h2>
                <hr style={{ width: "80%" }} />
                {
                    showAlert ?
                        <Alert variant="danger">
                            {alertText}
                        </Alert>
                        : null
                }                
                <Button variant="info" style={{ margin: "12px" }}>
                    <Link to="/formulario" className="CustomLink">Crear Nuevo Ejercicio</Link>
                </Button>
                <Table striped bordered >
                    <thead>
                        <tr>
                            <th>Usuario</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>

                    </tbody>
                </Table>

            </Container>
        )
    }

}

export default Administrator;