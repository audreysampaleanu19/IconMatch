import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState } from "react";

import "../App.css";

function Home() {


  return (
    <div className="app-container">

      <Container className="text-center">
        <div className="welcome-box">
          <h1 className= "bounce-title">Welcome to IconMatch!</h1>

          <p>
            A fun matching game for you
            <br />
            test your memory
          </p>
        </div>
      </Container>

      <Container className="mt-5">
        <Row className="justify-content-center g-4">


          <Col md={3}>
            <Card className="difficulty-card">
              <Card.Body className="text-center">

                <h2>Easy Mode</h2>

                <div className="icons-row">
                  <div className="square white"></div>
                  <div className="square green"></div>
                  <div className="square green"></div>
                </div>

                <p>
                  Match 4 pairs of<br />
                  icons together
                </p>

                <Button as={Link} to="/game?difficulty=Easy" className="play-btn" variant= "light" >
                  Play Now!
                </Button>

              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="difficulty-card">
              <Card.Body className="text-center">

                <h2>Intermediate Mode</h2>

                <div className="icons-row">
                  <div className="square white"></div>
                  <div className="square yellow"></div>
                  <div className="square yellow"></div>
                </div>

                <p>
                  Match 6 pairs of<br />
                  icons together
                </p>

                <Button as={Link} to="/game?difficulty=Intermediate" className="play-btn" variant= "light" >
                  Play Now!
                </Button>

              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="difficulty-card">
              <Card.Body className="text-center">

                <h2>Difficult Mode</h2>

                <div className="icons-row">
                <div className="square white"></div>
                  <div className="square red"></div>
                  <div className="square red"></div>
                </div>

                <p>
                  Match 8 pairs of<br />
                  icons together
                </p>

                <Button as={Link} to="/game?difficulty=Hard" className="play-btn" variant= "light" >
                  Play Now!
                </Button>

              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

    </div>
  );
}

export default Home;