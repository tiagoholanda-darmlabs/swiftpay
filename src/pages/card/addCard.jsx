import React, { useEffect } from "react";
import Card from "react-credit-cards-2";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import jwtDecode from "jwt-decode";
import SidebarMobile from "../components/sidebar.mobile";
import { mask } from "remask";
import axios from "axios";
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

import "react-credit-cards/es/styles-compiled.css";

var iss = "";
export function ValueIss() {
  const token = localStorage.getItem("token");
  useEffect(() => {
    const issToken = jwtDecode(token);
    iss = issToken.iss;
  }, [token]);
}
export default class AddCardPage extends React.Component {
  state = {
    number: "",
    name: "",
    expiry: "",
    cvc: "",
    issuer: "",
    focused: "",
    formData: null,
    reduxstate: {},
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

    const data = {
      numberCard: this.state.number,
      cvc: this.state.cvc,
      nameComplete: this.state.name,
      typeIssuer: this.state.issuer,
      validityDate: this.state.expiry,
      isActive: true,
    };

    const api = axios.create({
      baseURL: "http://localhost:8080/client/v1/",
    });
    const token = localStorage.getItem("token");
    api
      .post("cards/add", data, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        toast.success("Adicionado com sucesso!", {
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
                  <span>Adicionar cartão</span>
                </div>
              </CardHeader>
              <CardBody>
                <Row className="d-flex align-items-center">
                  <Col lg="6" className="mb-4">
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
