import React, { useState } from "react";
import {
  Container,
  Col,
  Form,
  FormGroup,
  Input,
  Label,
  Row,
  Button,
} from "reactstrap";

import "../../assets/css/global.css";
import logo from "../../assets/img/logo.svg";
import { mask } from "remask";

const PersonaldataPage = () => {
  const [newNameComplete, setNewNameComplete] = useState("");
  const [newCpf, setNewCpf] = useState("");
  const [newPhone, setNewPhone] = useState("");

  const handleNextStep = () => {
    var pathUrl = "/address";
    window.location = pathUrl;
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
          <h1 className="title-signin">Dados pessoais</h1>
          <h5 className="subtitle-singin">
            Por favor insira seus dados acessar sua conta
          </h5>
          <Form>
            <FormGroup className="inp-login">
              <Label for="nameComplete">Nome Completo</Label>
              <Input
                id="nameComplete"
                type="text"
                placeholder="Nome Completo"
                value={newNameComplete}
                onChange={(e) => {
                  setNewNameComplete(e.target.value);
                }}
                required
              />
            </FormGroup>
            <FormGroup className="inp-login">
              <Label for="CPF">CPF</Label>
              <Input
                id="CPF"
                type="text"
                placeholder="000.000.000-00"
                value={newCpf}
                onChange={(e) => {
                  setNewCpf(mask(e.target.value, ["999.999.999-99"]));
                }}
                required
              />
            </FormGroup>
            <FormGroup className="inp-login">
              <Label for="phone">Telefone</Label>
              <Input
                id="phone"
                type="text"
                placeholder="(00) 00000-0000"
                value={newPhone}
                onChange={(e) => {
                  setNewPhone(mask(e.target.value, ["(99) 99999-9999"]));
                }}
                required
              />
            </FormGroup>
            <Col className="d-grid">
              <div className="d-flex justify-content-center">
                <Button className="bt-signin" onClick={() => handleNextStep()}>
                  <div className="d-flex justify-content-center align-items-center bt-step">
                    Continue
                    <i id="arrow" className="bx bx-right-arrow-alt"></i>
                  </div>
                </Button>
              </div>
            </Col>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default PersonaldataPage;
