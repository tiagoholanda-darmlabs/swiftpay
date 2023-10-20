import React, { useEffect } from "react";
import Card from "react-credit-cards-2";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import jwtDecode from "jwt-decode";
import SidebarMobile from "../components/sidebar.mobile";
import { mask } from "remask";
import { toast } from "react-toastify";

import {
  Form,
  Container,
  Input,
  Label,
  FormGroup,
  Row,
  Col,
  Button,
  Card as CardStrap,
  CardHeader,
  CardBody,
  CardFooter,
} from "reactstrap";

import "react-credit-cards-2/es/styles-compiled.css";
import axios from "axios";

const options = [
  {
    label: "Crédito",
    value: "credit",
  },
  {
    label: "Débito",
    value: "debit",
  },
  {
    label: "Poupança",
    value: "savings",
  },
  {
    label: "Credito e Débito",
    value: "credit and debit",
  },
  {
    label: "Poupança e Débito",
    value: "savings and debit",
  },
];

var iss = "";
export function ValueIss() {
  const token = localStorage.getItem("token");
  useEffect(() => {
    const issToken = jwtDecode(token);
    iss = issToken.iss;
  }, [token]);
}
export default class CreateCardPage extends React.Component {
  state = {
    number: "",
    name: "",
    expiry: "",
    cvc: "",
    issuer: "",
    focused: "",
    formData: null,
    typeCard: "",
  };

  handleCallback = ({ issuer }) => {
    this.setState({ issuer });
  };

  handleInputFocus = ({ target }) => {
    this.setState({
      focused: target.name,
    });
  };

  handleInputChange = ({ target }) => {
    if (target.name === "number") {
      target.value = mask(target.value, ["9999 9999 9999 9999"]);
    } else if (target.name === "expiry") {
      target.value = mask(target.value, ["99/99"]);
    } else if (target.name === "cvc") {
      target.value = mask(target.value, ["999"]);
    }

    this.setState({ [target.name]: target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const formData = [...e.target.elements]
      .filter((d) => d.name)
      .reduce((acc, d) => {
        acc[d.name] = d.value;
        return acc;
      }, {});

    this.setState({ formData });
    console.log(this.state);

    const data = {
      numberCard: this.state.number,
      typeCard: this.state.typeCard,
      cvc: parseInt(this.state.cvc),
      nameComplete: this.state.name,
      typeIssuer: this.state.issuer,
      validityDate: this.state.expiry,
      isActive: false,
    };

    console.log(data);

    const api = axios.create({
      baseURL: "http://localhost:8080/client/v1",
    });

    const token = localStorage.getItem("token");
    console.log(token);
    api
      .post("cards/add", data, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        toast.success("Criação realizado com sucesso, aguarde a aprovação", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  render() {
    const { name, number, expiry, cvc, focused, issuer } = this.state;

    return (
      <>
        {iss === "ROLE_CLIENT" ? <NavbarCom /> : <NavbarAdmin />}
        <Container className="my-5 d-flex justify-content-center">
          <CardStrap className="card-shadow card-add-card m-xs">
            <Form onSubmit={this.handleSubmit}>
              <CardHeader className="bg-white">
                <div className="d-flex align-items-center gap-2">
                <i className='bx bx-id-card' ></i>
                  <span>Criar cartão</span>
                </div>
              </CardHeader>
              <CardBody>
                <Row className="d-flex align-items-center">
                  <Col lg="6">
                    <Card
                      number={number}
                      expiry={expiry}
                      cvc={cvc}
                      name={name}
                      focused={focused}
                      callback={this.handleCallback}
                    />
                  </Col>
                  <Col lg="6">
                    <Row>
                      <Col lg="12">
                        <FormGroup>
                          <Label for="cardType">Tipo do cartão</Label>
                          <Input
                            id="CardType"
                            value={options.value}
                            onChange={this.handleInputChange}
                            name="typeCard"
                            type="select"
                          >
                            <option disabled>Selecione </option>
                            {options.map((option) => (
                              <option value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </Input>
                        </FormGroup>
                      </Col>
                      <Col lg="12">
                        <FormGroup className="">
                          <Label for="number">Número do cartão</Label>
                          <Input
                            type="text"
                            name="number"
                            placeholder="0000 0000 0000 0000"
                            value={mask(number, ["9999 9999 9999 9999"])}
                            onChange={this.handleInputChange}
                            onFocus={this.handleInputFocus}
                            autoComplete="off"
                            required
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="12">
                        <FormGroup className="">
                          <Label for="name">Nome completo</Label>
                          <Input
                            type="text"
                            name="name"
                            placeholder="Nome Completo"
                            value={name}
                            onChange={this.handleInputChange}
                            onFocus={this.handleInputFocus}
                            autoComplete="off"
                            required
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup className="">
                          <Label for="expiry">Data de validade</Label>
                          <Input
                            type="text"
                            name="expiry"
                            placeholder="Mês/Ano"
                            value={mask(expiry, ["99/99"])}
                            onChange={this.handleInputChange}
                            onFocus={this.handleInputFocus}
                            autoComplete="off"
                            required
                          />
                        </FormGroup>
                      </Col>
                      <Col lg="6">
                        <FormGroup className="">
                          <Label for="cvc">CVC</Label>
                          <Input
                            type="number"
                            name="cvc"
                            placeholder="000"
                            value={mask(cvc, ["999"])}
                            onChange={this.handleInputChange}
                            onFocus={this.handleInputFocus}
                            autoComplete="off"
                            required
                          />
                        </FormGroup>
                        <input type="hidden" name="issuer" value={issuer} />
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </CardBody>
              <CardFooter className="bg-white">
                <div className="d-flex justify-content-end">
                  <Button type="submit" className="bt-add-card">
                    Adicione
                  </Button>
                </div>
              </CardFooter>
            </Form>
          </CardStrap>
        </Container>
        <SidebarMobile />
      </>
    );
  }
}
