import React, { useState, useEffect } from "react";
import SidebarMobile from "../components/sidebar.mobile";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import jwtDecode from "jwt-decode";
import { mask } from "remask";
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  Button,
  Form,
  FormGroup,
  Input,
  Label,
  Col,
  Row,
  InputGroup,
  CardFooter,
} from "reactstrap";
import axios from "axios";

const AddofficialPage = () => {
  const [newNameComplete, setNewNameComplete] = useState("");
  const [newCpf, setNewCpf] = useState("");
  const [newRg, setNewRg] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newConPassword, setNewConPassword] = useState("");
  const [newCep, setNewCep] = useState("");
  const [newState, setNewState] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [newDistrict, setNewDistrict] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConPass, setShowConPass] = useState(false);
  const [iss, setIss] = useState("");

  const token = localStorage.getItem("token");
  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
  }, [token]);

  const searchCEP = () => {
    const cep = newCep?.replace(/\D/g, "");
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((res) => res.json())
      .then((data) => {
        switch (data.uf) {
          default:
            break;
          case "AC":
            setNewState("Acre");
            break;
          case "AL":
            setNewState("Alagoas");
            break;
          case "AP":
            setNewState("Amapá");
            break;
          case "AM":
            setNewState("Amazonas");
            break;
          case "BA":
            setNewState("Bahia");
            break;
          case "CE":
            setNewState("Ceará");
            break;
          case "DF":
            setNewState("Distrito Federal");
            break;
          case "ES":
            setNewState("Espírito Santo");
            break;
          case "GO":
            setNewState("Goiás");
            break;
          case "MA":
            setNewState("Maranhão");
            break;
          case "MT":
            setNewState("Mato Grosso");
            break;
          case "MS":
            setNewState("Mato Grosso do Sul");
            break;
          case "MG":
            setNewState("Minas Gerais");
            break;
          case "PA":
            setNewState("Pará");
            break;
          case "PB":
            setNewState("Paraíba");
            break;
          case "PR":
            setNewState("Paraná");
            break;
          case "PE":
            setNewState("Pernambuco");
            break;
          case "PI":
            setNewState("Piauí");
            break;
          case "RJ":
            setNewState("Rio de Janeiro");
            break;
          case "RN":
            setNewState("Rio Grande do Norte");
            break;
          case "RS":
            setNewState("Rio Grande do Sul");
            break;
          case "RO":
            setNewState("Rondônia");
            break;
          case "RR":
            setNewState("Roraima");
            break;
          case "SC":
            setNewState("Santa Catarina");
            break;
          case "SP":
            setNewState("São Paulo");
            break;
          case "SE":
            setNewState("Sergipe");
            break;
          case "TO":
            setNewState("Tocantins");
            break;
        }
        setNewCity(data.localidade);
        setNewAddress(data.logradouro);
        setNewDistrict(data.bairro);
      });
  };

  const handleShowAndHide = () => {
    setShowPass(!showPass);
  };

  const handleShowAndHideCon = () => {
    setShowConPass(!showConPass);
  };

  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      cpf: newCpf,
      rg: newRg,
      nameComplete: newNameComplete,
      email: newEmail,
      password: newPassword,
      address: {
        road: newAddress,
        number: newNumber,
        cep: newCep,
        district: newDistrict,
        city: newCity,
        state: newState,
      },
    };

    api
      .post("official/v1", data, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        console.log("Deu Certo!");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      {iss === "ROLE_CLIENT" ? <NavbarCom /> : <NavbarAdmin />}
      <Container className="my-5 p-footer">
        <Form onSubmit={(e) => handleSubmit(e)}>
          <Card className="mb-3 card-shadow px-2">
            <CardHeader tag="h5" className="pt-4 bg-white border-0">
              <div className="d-flex align-items-center gap-2">
                <i className="bx bx-id-card"></i>
                Cadastrar Funcionário
              </div>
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
                    <Label for="email">Email</Label>
                    <Input
                      id="email"
                      type="text"
                      placeholder="exemplo@exemplo.com"
                      value={newEmail}
                      onChange={(e) => {
                        setNewEmail(e.target.value);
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
            <CardHeader tag="h5" className="pt-4 pb-3 bg-white border-0">
              <div className="d-flex align-items-center gap-2">
                <i className="bx bx-map"></i>
                Endereço
              </div>
            </CardHeader>
            <CardBody>
              <Col lg="12">
                <FormGroup>
                  <Label for="CEP">CEP</Label>
                  <InputGroup>
                    <Input
                      id="CEP"
                      type="text"
                      placeholder="CEP"
                      value={newCep}
                      onChange={(e) =>
                        setNewCep(mask(e.target.value, ["99999-999"]))
                      }
                      required
                    />
                    <Button className="bt-cep" onClick={() => searchCEP()}>
                      <div className="d-flex align-items-center justify-content-center">
                        <i className="bx bx-search"></i>
                      </div>
                    </Button>
                  </InputGroup>
                </FormGroup>
              </Col>
              <Row>
                <Col lg="6">
                  <FormGroup>
                    <Label for="state">Estado</Label>
                    <Input
                      id="state"
                      type="text"
                      placeholder="Estado"
                      value={newState}
                      onChange={(e) => {
                        setNewState(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup>
                    <Label for="city">Cidade</Label>
                    <Input
                      id="city"
                      type="text"
                      placeholder="Cidade"
                      value={newCity}
                      onChange={(e) => {
                        setNewCity(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
              </Row>
              <FormGroup>
                <Label for="Address">Endereço</Label>
                <Input
                  id="Address"
                  type="text"
                  placeholder="Rua/avendida/..."
                  value={newAddress}
                  onChange={(e) => {
                    setNewAddress(e.target.value);
                  }}
                  required
                />
              </FormGroup>
              <Row>
                <Col lg="6">
                  <FormGroup>
                    <Label for="number">Número</Label>
                    <Input
                      id="number"
                      type="number"
                      placeholder="0000"
                      value={newNumber}
                      onChange={(e) => {
                        setNewNumber(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup>
                    <Label for="district">Bairro</Label>
                    <Input
                      id="district"
                      type="text"
                      placeholder="Bairro"
                      value={newDistrict}
                      onChange={(e) => {
                        setNewDistrict(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
              </Row>
            </CardBody>
            <CardFooter className="bg-white border-0 pb-3">
              <div className="d-flex justify-content-end">
                <Button type="submit" className="bt-add-offi-adm">
                  <div className="d-flex justify-content-center align-items-center">
                    Salvar
                  </div>
                </Button>
              </div>
            </CardFooter>
          </Card>
        </Form>
      </Container>
      <SidebarMobile />
    </>
  );
};

export default AddofficialPage;
