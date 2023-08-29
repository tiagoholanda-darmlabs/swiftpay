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
  InputGroup,
} from "reactstrap";

import "../../assets/css/global.css";
import logo from "../../assets/img/logo.svg";

const SignupPage = () => {
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConPass, setShowConPass] = useState(false);

  const handleShowAndHide = () => {
    setShowPass(!showPass);
  };

  const handleShowAndHideCon = () => {
    setShowConPass(!showConPass);
  };

  const handleNextStep = () => {
    var pathUrl = "/personaldata";
    window.location = pathUrl;
  };

  return (
    <Container className="box-login">
      <Row className="d-flex align-items-center justify-content-center max-screen">
        <Col>
          <div className="d-flex justify-content-center mb-4">
            <img src={logo} alt="logo" className="logo-signin" />
          </div>
          <h1 className="title-signin">Cadastro</h1>
          <h5 className="subtitle-singin">
            Por favor insira seus dados acessar sua conta
          </h5>
          <Form>
            <FormGroup className="inp-login">
              <Label for="email">Email</Label>
              <Input
                id="email"
                type="text"
                placeholder="exemple@exemple.com"
                value={newEmail}
                onChange={(e) => {
                  setNewEmail(e.target.value);
                }}
                required
              />
            </FormGroup>
            <FormGroup className="mb-0">
              <Label for="password">Senha</Label>
              <InputGroup className="inp-login">
                <Input
                  id="password"
                  type={!showPass ? "password" : "text"}
                  placeholder="Senha"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <Button
                  className="show-pass"
                  onClick={() => handleShowAndHide()}
                >
                  <div className="d-flex align-items-center justify-content-center">
                    {!showPass ? (
                      <i className="bx bx-show"></i>
                    ) : (
                      <i className="bx bx-hide"></i>
                    )}
                  </div>
                </Button>
              </InputGroup>
            </FormGroup>
            <FormGroup className="mb-0">
              <Label for="password">Confirme a senha</Label>
              <InputGroup className="inp-login">
                <Input
                  id="password"
                  type={!showConPass ? "password" : "text"}
                  placeholder="confirme senha"
                  required
                />
                <Button
                  className="show-pass"
                  onClick={() => handleShowAndHideCon()}
                >
                  <div className="d-flex align-items-center justify-content-center">
                    {!showConPass ? (
                      <i className="bx bx-show"></i>
                    ) : (
                      <i className="bx bx-hide"></i>
                    )}
                  </div>
                </Button>
              </InputGroup>
            </FormGroup>
            <Col className="d-grid">
              <div className="mt-0 mb-4">
                <FormGroup check>
                  <Input name="radio1" type="radio" />{" "}
                  <Label check>
                    Estou de acordo com os <span className="terms">Termos de serviços e política de privacidade</span>
                  </Label>
                </FormGroup>
              </div>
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

export default SignupPage;
