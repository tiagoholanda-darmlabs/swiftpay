import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import Navbar from "../components/navbar";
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
} from "reactstrap";
import { ToastContainer } from "react-toastify";
import axios from "axios";

const AddAdminPage = () => {
  const [titleNav] = useState("Cadastro de administrador");
  const [newNameComplete, setNewNameComplete] = useState("");
  const [newCpf, setNewCpf] = useState("");
  const [newRg, setNewRg] = useState("");
  const [newAgency, setNewAgency] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newConPassword, setNewConPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConPass, setShowConPass] = useState(false);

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
      .post("", data, {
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
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Container className="my-5 p-footer">
          <Form>
            <Card className="mb-3">
              <CardHeader tag="h6">Cadastrar Administradores</CardHeader>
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
            </Card>
            <div className="d-flex justify-content-end mt-3">
              <Button type="submit" className="bt-account">
                <div className="d-flex justify-content-center align-items-center bt-step">
                  Salvar
                </div>
              </Button>
            </div>
          </Form>
          <ToastContainer />
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default AddAdminPage;
