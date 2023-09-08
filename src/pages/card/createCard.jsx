import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import Cards from "react-credit-cards";
import { mask } from "remask";

import {
  Form,
  Container,
  Input,
  Label,
  FormGroup,
  Row,
  Col,
  Button,
} from "reactstrap";

const CreateCardPage = () => {
  const [titleNav] = useState("Cartão");
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
    focus: "",
  });

  const handleInputChange = (evt) => {
    const { name, value } = evt.target;

    setCard((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputFocus = (e) => {
    setCard((prev) => ({ ...prev, focus: e.target.name }));
  };
  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Container>
          <div className="my-4 d-flex align-items-center gap-2">
            <i className="bx bx-money"></i>
            <span>Criar cartão</span>
          </div>
          <Row className="d-flex align-items-center">
            <Col lg="6">
              <Cards
                number={card.number}
                expiry={card.expiry}
                cvc={card.cvc}
                name={card.name}
                focused={card.focus}
              />
            </Col>
            <Col lg="6">
              <Form className="mt-5">
                <Row>
                  <Col lg="12">
                    <FormGroup>
                      <Label for="cardType">Tipo do cartão</Label>
                      <Input id="CardType" name="select" type="select">
                        <option disabled defaultChecked>
                          Selecione{" "}
                        </option>
                        <option>Crédito</option>
                        <option>Débito</option>
                        <option>Poupança</option>
                        <option>Credito e Débito</option>
                        <option>Poupança e Débito</option>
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
                        value={mask(card.number, ["9999 9999 9999 999999"])}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                      />
                    </FormGroup>
                  </Col>
                  <Col lg="12">
                    <FormGroup className="">
                      <Label for="nameComplete">Nome completo</Label>
                      <Input
                        type="text"
                        name="name"
                        placeholder="Nome Completo"
                        value={card.name}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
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
                        value={mask(card.expiry, ["99/99"])}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                      />
                    </FormGroup>
                  </Col>
                  <Col lg="6">
                    <FormGroup className="">
                      <Label for="cvc">CVC</Label>
                      <Input
                        type="number"
                        name="cvc"
                        placeholder="0000"
                        value={mask(card.cvc, ["0000"])}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <div className="d-flex justify-content-center mb-5">
                  <Button type="submit" className="bt-signin m-xs-create">
                    Adicione
                  </Button>
                </div>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default CreateCardPage;
