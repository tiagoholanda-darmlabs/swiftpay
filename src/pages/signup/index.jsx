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
import { ToastContainer, toast } from "react-toastify";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ChangeStepSinup } from "../../redux/actions/signup.actions";

const SignupPage = () => {
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newConPassword, setNewConPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConPass, setShowConPass] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleShowAndHide = () => {
    setShowPass(!showPass);
  };

  const handleShowAndHideCon = () => {
    setShowConPass(!showConPass);
  };

  const handleNextStep = (e) => {
    if (newPassword.length >= 8 && newConPassword.length >= 8) {
      var pathUrl = "/personaldata";
      const data = {
        email: newEmail,
        password: newPassword,
      };
      if (newConPassword === newPassword) {
        dispatch(ChangeStepSinup(data));
        navigate(pathUrl);
      } else {
        toast.warn("Verifique os campos de senha!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      }
    } else {
      toast.warn("Senha mínino 8 dígito, verifique!", {
        position: "top-right",
        theme: "colored",
        draggable: false,
        pauseOnHover: false,
        hideProgressBar: true,
        autoClose: 1500,
      });
    }
    e.preventDefault();
  };

  const handleOpenLogin = () => {
    var pathUrl = "/";
    window.location = pathUrl;
  };

  return (
    <Container className="box-login">
      <Row className="d-flex align-items-center justify-content-center max-screen">
        <Col>
          <div className="d-flex justify-content-center mb-4">
            <img src={logo} alt="logo" className="logo-signin" />
          </div>
          <h1 className="title-signup">Cadastro</h1>
          <h5 className="subtitle-singin">
            Por favor insira seus dados acessar sua conta
          </h5>
          <Form onSubmit={(e) => handleNextStep(e)}>
            <FormGroup className="inp-login">
              <Label for="email">Email</Label>
              <Input
                id="email"
                type="email"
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
              <Label for="ConPassword">Confirme a senha</Label>
              <InputGroup className="inp-login">
                <Input
                  id="ConPassword"
                  type={!showConPass ? "password" : "text"}
                  placeholder="confirme senha"
                  value={newConPassword}
                  onChange={(e) => setNewConPassword(e.target.value)}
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
                  <Input name="radio1" type="radio" required />{" "}
                  <Label check>
                    Estou de acordo com os{" "}
                    <span className="terms">
                      Termos de serviços e política de privacidade
                    </span>
                  </Label>
                </FormGroup>
              </div>
              <div className="d-flex justify-content-center">
                <Button type="submit" className="bt-signin">
                  <div className="d-flex justify-content-center align-items-center bt-step">
                    Continue
                    <i id="arrow" className="bx bx-right-arrow-alt"></i>
                  </div>
                </Button>
              </div>
              <div className="new-account">
                Você não tem conta?
                <span
                  className="new-acc-color ms-1"
                  onClick={() => handleOpenLogin()}
                >
                  Login
                </span>
              </div>
            </Col>
          </Form>
        </Col>
      </Row>
      <ToastContainer />
    </Container>
  );
};

export default SignupPage;
