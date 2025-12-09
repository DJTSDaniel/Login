import React from "react";
import { Button, Container, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

import axios from "axios";

class ErrorLogin extends React.Component 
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
            backgroundImage: 'url("Error.png")', // ← IMAGEN DE ERROR
            backgroundSize: '300px 300px',
            backgroundPosition: 'center',
             backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed'
        }}
            >
                <h1 className="AlignCenter" > USUARIO NO REGISTRADO EN LA APLICACION WEB </h1>
                <hr style={{ width: "120%" }} />
                {
                    showAlert ?
                        <Alert variant="danger">
                            {alertText}
                        </Alert>
                        : null
                }                
                <Button variant="info" style={{ margin: "12px" }}>
                    <Link to="/" className="CustomLink">Intentar de nuevo</Link>
                </Button>

            </Container>
        )
    }

}

export default ErrorLogin;