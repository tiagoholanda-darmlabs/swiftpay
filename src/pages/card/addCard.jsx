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

const AddCardPage = () => {
  const [titleNav] = useState("Cartão");
  const [card, setCard] = useState({
    numberCard: "",
    validityDate: "",
    cvc: "",
    nameComplete: "",
    focus: "",
    issuer: ""
  });

  const handleInputChange = (evt) => {
    const { name, value } = evt.target;

    setCard((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputFocus = (e) => {
    setCard((prev) => ({ ...prev, focus: e.target.name }));
  };

  const handleAddCard = (e) => {
    console.log(card)
    e.preventDefault()
  }

  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Container>
          <div className="my-4 d-flex align-items-center gap-2">
            <i className="bx bx-money"></i>
            <span>Adicionar cartão</span>
          </div>
          <Row className="d-flex align-items-center">
            <Col lg="6">
              <Cards
                number={card.numberCard}
                expiry={card.validityDate}
                cvc={card.cvc}
                name={card.nameComplete}
                focused={card.focus}
              />
            </Col>
            <Col lg="6">
              <Form className="mt-5" onSubmit={(e) => handleAddCard(e)}>
                <Row>
                  <Col lg="12">
                    <FormGroup className="">
                      <Label for="numberCard">Número do cartão</Label>
                      <Input
                        type="text"
                        name="numberCard"
                        placeholder="0000 0000 0000 0000"
                        value={mask(card.numberCard, ["9999 9999 9999 999999"])}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        required
                      />
                    </FormGroup>
                  </Col>
                  <Col lg="12">
                    <FormGroup className="">
                      <Label for="nameComplete">Nome completo</Label>
                      <Input
                        type="text"
                        name="nameComplete"
                        placeholder="Nome Completo"
                        value={card.nameComplete}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        required
                      />
                    </FormGroup>
                  </Col>
                  <Col lg="6">
                    <FormGroup className="">
                      <Label for="validityDate">Data de validade</Label>
                      <Input
                        type="text"
                        name="validityDate"
                        placeholder="Mês/Ano"
                        value={mask(card.validityDate, ["99/9999"])}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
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
                        placeholder="0000"
                        value={mask(card.cvc, ["9999"])}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>
                <div className="d-flex justify-content-center pb-3">
                  <Button type="submit" className="bt-signin m-xs">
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

export default AddCardPage;
