import React, { useState, useEffect } from "react";
import jwtDecode from "jwt-decode";
import SidebarMobile from "../components/sidebar.mobile";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  InputGroup,
  Button,
  CardHeader,
  CardBody,
  Card,
  CardFooter
} from "reactstrap";
import { ToastContainer } from "react-toastify";
import axios from "axios";

const AddAdminPage = () => {
  const [newNameComplete, setNewNameComplete] = useState("");
  const [newCpf, setNewCpf] = useState("");
  const [newRg, setNewRg] = useState("");
  const [newAgency, setNewAgency] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newConPassword, setNewConPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConPass, setShowConPass] = useState(false);
  const [iss, setIss] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
  }, [token]);

  const handleShowAndHide = () => {
    setShowPass(!showPass);
  };

  const handleShowAndHideCon = () => {
    setShowConPass(!showConPass);
  };

  const api = axios.create({
    baseURL: "http://localhost:8080",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      nameComplete: newNameComplete,
      rg: newRg,
      cpf: newCpf,
      agency: newAgency,
      password: newPassword,
    };

    const token = localStorage.getItem("token");

    api
      .post("/adm/v1", data, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        console.log("Deu certo");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      {iss === "ROLE_CLIENT" ? <NavbarCom /> : <NavbarAdmin />}
      <Container className="my-5 p-footer">
        <Form onSubmit={(e) => handleSubmit}>
          <Card className="mb-3 card-shadow px-2">
            <CardHeader tag="h5" className="pt-4 bg-white border-0">
              Cadastrar Administradores
            </CardHeader>
            <CardBody>
              <Row>
                <Col lg="12">
                  <FormGroup>
                    <Label for="nameComplete">Nome completo</Label>
                    <Input
                      id="nameComplete"
                      type="text"
                      placeholder="Nome completo"
                      value={newNameComplete}
                      onChange={(e) => {
                        setNewNameComplete(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup>
                    <Label for="rg">RG</Label>
                    <Input
                      id="rg"
                      type="text"
                      placeholder="00000000000"
                      value={newRg}
                      onChange={(e) => {
                        setNewRg(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup>
                    <Label for="cpf">CPF</Label>
                    <Input
                      id="cpf"
                      type="text"
                      placeholder="000.000.000-00"
                      value={newCpf}
                      onChange={(e) => {
                        setNewCpf(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="12">
                  <FormGroup>
                    <Label for="agency">Agência</Label>
                    <Input
                      id="agency"
                      type="text"
                      placeholder="00000-0"
                      value={newAgency}
                      onChange={(e) => {
                        setNewAgency(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup className="mb-0">
                    <Label for="password">Senha</Label>
                    <InputGroup>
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
                </Col>
                <Col lg="6">
                  <FormGroup className="mb-0">
                    <Label for="ConPassword">Confirme a senha</Label>
                    <InputGroup>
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
                </Col>
              </Row>
            </CardBody>
            <CardFooter className="bg-white border-0 pb-3">
              <div className="d-flex justify-content-end mt-3">
                <Button type="submit" className="bt-add-offi-adm">
                  <div className="d-flex justify-content-center align-items-center bt-step">
                    Salvar
                  </div>
                </Button>
              </div>
            </CardFooter>
          </Card>
        </Form>
        <ToastContainer />
      </Container>
      <SidebarMobile />
    </>
  );
};

export default AddAdminPage;
