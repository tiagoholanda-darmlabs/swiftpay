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
import { toast, ToastContainer } from "react-toastify";
import { mask } from "remask";
import mastercard from "../../assets/img/mastercard.svg";
import visa from "../../assets/img/bxl-visa.svg";
import elo from "../../assets/img/logo_banner_a10b957a03.png";
import hipercard2 from "../../assets/img/hipercard_payment_method_icon_142755.png";
import amex from "../../assets/img/349228.png";
import CardCreditNull from "../card/components/cardCreditNull";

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
import axios from "axios";

const HomePage = (args) => {
  const [stateCards, setStateCards] = useState([]);
  const [modal, setmodal] = useState(false);
  const [rangeValue, setRangeValue] = useState(500);
  const [iss, setIss] = useState("");
  const [titleNav] = useState("Início");

  const token = localStorage.getItem("token");
  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);

    api
      .get(`client/v1/cards/`, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        setStateCards(e.data);
      })
      .catch((e) => {
        console.log(e);
      });
  }, [api, token]);

  const handleUrlLoan = () => {
    setmodal(!modal);
  };

  const handleUrlCredit = () => {
    var pathUrl = "http://localhost:3000/credit";
    window.location = pathUrl;
  };

  const handleSubmitBorrowing = (env) => {
    env.preventDefault();
    api
      .post(
        "borrowing/v1/",
        { quantity: rangeValue * 100 },
        {
          headers: {
            Authorization: token,
          },
        }
      )
      .then((e) => {
        toast.success("Solicitação realizado com sucesso!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      })
      .catch((err) => {
        toast.error("Error, verifique!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      });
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
          <Form onSubmit={(e) => handleSubmitBorrowing(e)}>
            <ModalHeader
              toggle={() => handleUrlLoan()}
              className="border-0 pb-4"
            >
              Valor do empréstimo
            </ModalHeader>
            <ModalBody className="px-4">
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
              <div>
                <FormGroup>
                  <Label for="valueRange">Valor</Label>
                  <Input
                    id="valueRange"
                    type="number"
                    placeholder="Valor"
                    max={1000}
                    value={rangeValue}
                    onChange={(e) => {
                      setRangeValue(mask(e.target.value, ["9999"]));
                    }}
                    required
                  />
                </FormGroup>
              </div>
            </ModalBody>
            <ModalFooter className="border-0">
              <Button className="bt-account">Solicitar</Button>
            </ModalFooter>
          </Form>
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
            {Array.isArray(stateCards) ? (
              <Card className="card-shadow py-5 px-2">
                <CardCreditNull
                  typeCard={"Tipo do cartão"}
                  name={"Nome Completo"}
                  date={"00/00"}
                  numberCard={"0000 0000 0000 0000"}
                />
              </Card>
            ) : (
              <Card className="card-shadow py-5 px-2">
                <CardCredit
                  typeCard={
                    stateCards[0]?.type !== null
                      ? ""
                      : stateCards[0].type === "savings"
                      ? "Poupança"
                      : stateCards[0].type === "debit"
                      ? "Débito"
                      : stateCards[0].type === "credit"
                      ? "Crédito"
                      : stateCards[0].type === "credit and debit"
                      ? "Crédito e Débito"
                      : stateCards[0].type === "savings and debit"
                      ? "Poupança e Débito"
                      : " "
                  }
                  name={stateCards[0]?.nameComplete}
                  date={stateCards[0]?.validityDate}
                  numberCard={stateCards[0]?.numberCard}
                  typeIssuer={
                    stateCards[0]?.typeIssuer === "mastercard" ? (
                      <img src={mastercard} alt="mastercard" />
                    ) : stateCards[0]?.typeIssuer === "visa" ? (
                      <img
                        src={visa}
                        alt="visa"
                        className="text-white"
                        style={{ width: "2rem" }}
                      />
                    ) : stateCards[0]?.typeIssuer === "hipercard" ? (
                      <img
                        src={hipercard2}
                        alt="elo"
                        style={{ width: "3.5rem" }}
                      />
                    ) : stateCards[0]?.typeIssuer === "elo" ? (
                      <img src={elo} alt="elo" style={{ width: "2rem" }} />
                    ) : (
                      <img src={amex} alt="amex" style={{ width: "2rem" }} />
                    )
                  }
                />
              </Card>
            )}
          </Col>
          <Col lg="4" className="p-footer">
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Empréstimo</span>
            </div>
            <Card
              className="card-shadow card-create py-5"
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
                    <i className="bx bx-right-arrow-alt text-dark"></i>
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <ToastContainer />
      </Container>
      <SidebarMobile />
    </>
  );
};

export default HomePage;
