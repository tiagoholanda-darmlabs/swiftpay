import React, { useEffect, useState } from "react";
import SidebarMobile from "../components/sidebar.mobile";
import Banner from "../components/banner";
import loan from "../../assets/img/Banknote-amico.svg";
import CardCredit from "../card/components/cardcredit";
import jwtDecode from "jwt-decode";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import NavbarComMobile from "../components/navbar.client.mobile";
import NavbarMobile from "../components/navbar.mobile";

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
  const [typeCard] = useState("Débito");
  const [name] = useState("Tiago Bezerra Holanda");
  const [date] = useState("09/2004");
  const [numberCard] = useState("1234 1234 1234 1223");
  const [modal, setmodal] = useState(false);
  const [rangeValue, setRangeValue] = useState(500);
  const [iss, setIss] = useState("");
  const [titleNav] = useState("Início")

  const token = localStorage.getItem("token");

  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
  }, [token]);

  const handleUrlLoan = () => {
    setmodal(!modal);
  };

  const handleUrlCredit = () => {
    var pathUrl = "http://localhost:3000/credit";
    window.location = pathUrl;
  };

  return (
    <>
      {iss === "ROLE_CLIENT" ? (
        <>
          <div className="nav-desktop">
            <NavbarCom />
          </div>
          <div className="nav-mobile">
            <NavbarComMobile />
          </div>
        </>
      ) : (
        <>
          <div className="nav-desktop">
            <NavbarAdmin />
          </div>
          <div className="nav-mobile">
            <NavbarMobile titleNav={titleNav} />
          </div>
        </>
      )}
      <Banner />
      <Container>
        <Modal
          centered
          isOpen={modal}
          toggle={() => handleUrlLoan()}
          {...args}
          className="border-0"
        >
          <ModalHeader toggle={() => handleUrlLoan()} className="border-0 pb-4">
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
            <div className="my-4 d-flex align-items-center gap-2 justify-content-between">
              <div className="d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                Cartão
              </div>
              <span className="see-more pb-1" onClick={() => handleUrlCredit()}>
                Ver mais
                <i className="bx bx-right-arrow-alt"></i>
              </span>
            </div>
            <Card className="card-shadow py-5 px-2">
              <CardCredit
                typeCard={typeCard}
                name={name}
                date={date}
                numberCard={numberCard}
              />
            </Card>
          </Col>
          <Col lg="4" className="p-footer">
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Empréstimo</span>
            </div>
            <Card className="card-shadow card-create py-5" onClick={() => handleUrlLoan()}>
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
                    <i className="bx bx-right-arrow-alt text-dark"></i>
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
      <SidebarMobile />
    </>
  );
};

export default HomePage;
