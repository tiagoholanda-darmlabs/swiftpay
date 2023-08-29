import React, { useState } from "react";
import {
  Container,
  Col,
  Form,
  Row,
  Button,
  FormGroup,
  Input,
  Label,
} from "reactstrap";

import "../../assets/css/global.css";
import logo from "../../assets/img/logo.svg";
import {mask} from "remask";

const VerificationcodePage = () => {
  const [newCode, setNewCode] = useState("");
  const handleNextStep = () => {
    var pathUrl = "/vfcode";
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
          <h1 className="title-signin">Código de verificação</h1>
          <h5 className="subtitle-singin mb-3">
            verifique seu e-mail, o código de verificação foi enviado para seu
            e-mail
          </h5>
          <Form>
            <FormGroup className="py-5">
              <Label for="number">Digite o código de verificação</Label>
              <Input
                id="number"
                type="text"
                placeholder="000-000"
                value={newCode}
                onChange={(e) => setNewCode(mask(e.target.value, ["999-999"]))}
                required
              />
            </FormGroup>
            <div className="d-flex justify-content-center">
              <Button className="bt-signin" onClick={() => handleNextStep()}>
                <div className="d-flex justify-content-center align-items-center bt-step">
                  Cadastrar
                </div>
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default VerificationcodePage;
