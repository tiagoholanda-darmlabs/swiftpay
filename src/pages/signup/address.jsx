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

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ChangeStepAddress } from "../../redux/actions/address.actions";

const AddressPage = () => {
  const [newCep, setNewCep] = useState("");
  const [newState, setNewState] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [newDistrict, setNewDistrict] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNextStep = (e) => {
    var pathUrl = "/accounttype";
    const data = {
      cep: newCep,
      state: newState,
      city: newCity,
      road: newAddress,
      number: newNumber,
      district: newDistrict,
    };
    dispatch(ChangeStepAddress(data));
    navigate(pathUrl);
    e.preventDefault();
  };

  const handleBackStep = () => {
    var pathUrl = "/personaldata";
    window.location = pathUrl;
  };

  const searchCEP = () => {
    const cep = newCep?.replace(/\D/g, "");
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((res) => res.json())
      .then((data) => {
        switch (data.uf) {
          default:
          break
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
          <h1 className="title-signup">Endereço</h1>
          <h5 className="subtitle-singin">
            Por favor insira seus dados acessar sua conta
          </h5>
          <Form onSubmit={(e) => handleNextStep(e)}>
            <Col lg="12">
              <FormGroup className="inp-login">
                <Label for="CEP">CEP</Label>
                <InputGroup className="inp-login">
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
            <FormGroup className="inp-login">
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
            <Col className="d-grid">
              <div className="d-flex justify-content-center">
                <Button type="submit" className="bt-signin">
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

export default AddressPage;
