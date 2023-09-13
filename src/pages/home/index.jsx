import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import Banner from "../components/banner";
import loan from "../../assets/img/Banknote-amico.svg";
import CardCredit from "../card/components/cardcredit";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardSubtitle,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  Input,
  FormGroup,
  Form,
} from "reactstrap";

const HomePage = (args) => {
  const [titleNav] = useState("Início");
  const [typeCard] = useState("Débito");
  const [name] = useState("Tiago Bezerra Holanda");
  const [date] = useState("09/2004");
  const [numberCard] = useState("1234 1234 1234 1223");
  const [modal, setmodal] = useState(false);
  const [rangeValue, setRangeValue] = useState(500);

  const handleUrlLoan = () => {
    setmodal(!modal);
  };

  const handleUrlCredit = () => {
    var pathUrl = "http://localhost:3000/credit";
    window.location = pathUrl;
  };

  console.log(rangeValue);

  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Banner />
        <Container>
          <Modal
            centered
            isOpen={modal}
            toggle={() => handleUrlLoan()}
            {...args}
            className="border-0"
          >
            <ModalHeader
              toggle={() => handleUrlLoan()}
              className="border-0 pb-4"
            >
              Valor do empréstimo
            </ModalHeader>
            <ModalBody className="px-4">
              <Form>
                <FormGroup>
                  <Label for="rangeLoan">
                    Selecione o valor do seu empréstimo
                  </Label>
                  <Input
                    id="rangeLoan"
                    min="1"
                    max="1000"
                    value={rangeValue}
                    onChange={(e) => setRangeValue(e.target.value)}
                    name="range"
                    type="range"
                  />
                </FormGroup>
              </Form>
              <div>
                <span className="bg-range">Valor R$ {rangeValue},00</span>
              </div>
            </ModalBody>
            <ModalFooter className="border-0">
              <Button className="bt-account" onClick={() => handleUrlLoan()}>
                Solicitar
              </Button>
            </ModalFooter>
          </Modal>
          <Row>
            <Col className="mb-2" lg="auto" xs="12">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Cartão</span>
              </div>
              <Card className="card-card-credit pt-4 pb-5 px-2">
                <span
                  className="see-more pb-1"
                  onClick={() => handleUrlCredit()}
                >
                  Ver mais
                  <i className="bx bx-right-arrow-alt"></i>
                </span>
                <CardCredit
                  typeCard={typeCard}
                  name={name}
                  date={date}
                  numberCard={numberCard}
                />
              </Card>
            </Col>
            <Col lg="4">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Empréstimo</span>
              </div>
              <Card
                className="card-create py-5"
                onClick={() => handleUrlLoan()}
              >
                <div className="d-flex align-items-center justify-content-center">
                  <img alt="addcard" src={loan} style={{ width: "12rem" }} />
                </div>
                <CardBody className="mt-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <CardTitle tag="h5" className="title-card-credit">
                        Empréstimo disponível
                      </CardTitle>
                      <CardSubtitle
                        className="subtitle-card-credit mb-2 text-muted"
                        tag="h6"
                      >
                        Fazer empréstimo
                      </CardSubtitle>
                    </div>
                    <Button className="bg-transparent border-0">
                      <i class="bx bx-right-arrow-alt text-dark"></i>
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default HomePage;
