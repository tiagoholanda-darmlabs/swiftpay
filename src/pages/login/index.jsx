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
import { mask } from "remask";

import axios from "axios";

const LoginPage = () => {
  const [newCpf, setNewCpf] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleShowAndHide = () => {
    setShowPass(!showPass);
  };

  const handleOpenSingup = () => {
    var pathUrl = "/signup";
    window.location = pathUrl;
  };

  const api = axios.create({
    baseURL: "http://localhost:8080/client/v1/"
  })

  const handleLoginClient = (e) => {
    e.preventDefault()
    const data = {
      cpf: newCpf,
      password: newPassword
    }

    // const response = await fetch("http://localhost:8080/client/v1/login", {
    //   method: 'POST',
    //   headers: {'Content-Type': 'application/json'},
    //   body: JSON.stringify(data)
    // })

    api
      .post("login", data)
      .then((e) => {
        console.log("Deu Certo! ", e)
      })

    
  };

  return (
    <Container className="box-login">
      <Row className="d-flex align-items-center justify-content-center max-screen">
        <Col>
          <div className="d-flex justify-content-center mb-4">
            <img src={logo} alt="logo" className="logo-signin" />
          </div>
          <h1 className="title-signin">Login</h1>
          <h5 className="subtitle-singin">
            Por favor insira seus dados acessar sua conta
          </h5>
          <Form onSubmit={(e) => handleLoginClient(e)}>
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
            <FormGroup className="mb-0">
              <Label for="password">Senha</Label>
              <InputGroup className="inp-login">
                <Input
                  id="password"
                  type={!showPass ? "password" : "text"}
                  placeholder="Senha"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="false"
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
            <Col className="d-grid">
              <div className="d-flex justify-content-between">
                <FormGroup check className="mt-0 mb-4">
                  <Input type="checkbox" />{" "}
                  <Label check className="remember">
                    Lembra de mim?
                  </Label>
                </FormGroup>
                <span className="forgot">Esqueceu a senha?</span>
              </div>
              <div className="d-flex justify-content-center">
                <Button type="submit" className="bt-signin">
                  Entrar
                </Button>
              </div>
              <div className="new-account">
                Você tem conta?
                <span
                  className="new-acc-color ms-1"
                  onClick={() => handleOpenSingup()}
                >
                  Cadastrar
                </span>
              </div>
            </Col>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;
