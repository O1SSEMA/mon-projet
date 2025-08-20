import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'; // Importer Bootstrap
import { Navbar, Container, Nav, Card } from "react-bootstrap";

function App() {
  return (
    <> {/* React Fragment */}
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">Mon Projet</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Accueil</Nav.Link>
              <Nav.Link href="#features">Fonctionnalités</Nav.Link>
              <Nav.Link href="#about">À propos</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* En-tête */}
        <header className="text-center p-4">
          <h1>Bienvenue sur mon projet React + Bootstrap 🚀</h1>
          <p>Un exemple simple avec une navbar, un header et des cartes.</p>
        </header>

        {/* Cartes */}
        <Container className="d-flex gap-3 justify-content-center">
          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Carte 1</Card.Title>
              <Card.Text>
                Ceci est la première carte avec React-Bootstrap.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Carte 2</Card.Title>
              <Card.Text>
                Ceci est la deuxième carte avec React-Bootstrap.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Carte 3</Card.Title>
              <Card.Text>
                Ceci est la troisième carte avec React-Bootstrap.
              </Card.Text>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default App;
