import React, { useState } from "react";
import { Container, Col, Form, Row, Button, Card, Input } from "reactstrap";

import "../../assets/css/global.css";
import logo from "../../assets/img/logo.svg";

const AccounttypePage = () => {
  const [checkSavings, setCheckSavings] = useState(false);
  const [checkChain, setCheckChain] = useState(false);
  const handleNextStep = () => {
    var pathUrl = "/vfcode";
    window.location = pathUrl;
  };

  const handleCheckSavings = () => {
    if (!checkChain === false) {
      setCheckChain(false);
    }
    setCheckSavings(!checkSavings);
  };

  const handleCheckChain = () => {
    if (!checkSavings === false) {
      setCheckSavings(false);
    }
    setCheckChain(!checkChain);
  };

  const handleBackStep = () => {
    var pathUrl = "/signup";
    window.location = pathUrl;
  };

  return (
    <Container className="box-login">
      <Row className="d-flex align-items-center justify-content-center max-screen">
        <Col>
          <div className="d-flex justify-content-center mb-4">
            <img src={logo} alt="logo" className="logo-signin" />
          </div>
          <div
            className="back-step d-flex align-items-center"
            onClick={() => handleBackStep()}
          >
            <i
              id="left-arr"
              className="bx bx-left-arrow-alt left-arr c-pointer"
            ></i>
            <span className="c-pointer">Voltar</span>
          </div>
          <h1 className="title-signin">Tipo de conta</h1>
          <h5 className="subtitle-singin mb-3">
            Escolha o seu tipo de conta que irá utilizar
          </h5>
          <Form>
            <div className="d-flex justify-content-center mb-4">
              <Card
                className={`d-flex justify-content-center align-items-center card-acc-type ${
                  !checkChain === true ? " " : "card-color"
                }`}
                onClick={() => handleCheckChain()}
              >
                <Input
                  type="checkbox"
                  checked={checkChain}
                  className="d-none"
                />
                <div>Conta Corrente</div>
              </Card>
            </div>
            <div className="d-flex justify-content-center mb-4">
              <Card
                className={`d-flex justify-content-center align-items-center card-acc-type ${
                  !checkSavings === true ? " " : "card-color"
                }`}
                onClick={() => handleCheckSavings()}
              >
                <Input
                  type="checkbox"
                  checked={checkSavings}
                  className="d-none"
                />
                <div>Conta Poupança</div>
              </Card>
            </div>
            <div className="d-flex justify-content-center">
              <Button className="bt-signin" onClick={() => handleNextStep()}>
                <div className="d-flex justify-content-center align-items-center bt-step">
                  Continue
                  <i id="arrow" className="bx bx-right-arrow-alt"></i>
                </div>
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default AccounttypePage;
