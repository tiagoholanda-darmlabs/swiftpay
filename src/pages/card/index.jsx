import React, { useEffect, useState } from "react";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import SidebarMobile from "../components/sidebar.mobile";
import Banner from "../components/banner";
import CardCredit from "./components/cardcredit";
import ApprovalCard from "./approvalCard";
import { ToastContainer } from "react-toastify";
import mastercard from "../../assets/img/mastercard.svg";
import visa from "../../assets/img/bxl-visa.svg";
import elo from "../../assets/img/logo_banner_a10b957a03.png";
import hipercard2 from "../../assets/img/hipercard_payment_method_icon_142755.png";
import amex from "../../assets/img/349228.png";
import CardCreditNull from "./components/cardCreditNull";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardSubtitle,
  Button,
  ButtonGroup,
  Modal,
  ModalBody,
  ModalFooter,
} from "reactstrap";

import createCard from "../../assets/img/Credit card-rafiki.svg";
import addCard from "../../assets/img/Credit card-amico.svg";
import axios from "axios";
import jwtDecode from "jwt-decode";

const CardCreditPage = (args) => {
  // const [isShowMore, setIsShowMore] = useState(false);
  const [stateCards, setStateCards] = useState([]);
  const [iss, setIss] = useState("");
  const [modalDelete, setModalDelete] = useState(false);
  const [numberCard, setNumberCard] = useState("");

  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  const token = localStorage.getItem("token");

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

  /* const toggleReadMoreLess = () => {
    setIsShowMore(!isShowMore);
  }; */

  const handleUrlAddCard = () => {
    var pathUrl = "http://localhost:3000/addcard";
    window.location = pathUrl;
  };

  const handleUrlCreateCard = () => {
    var pathUrl = "http://localhost:3000/createcard";
    window.location = pathUrl;
  };

  const handleOpenModalDelete = (id) => {
    setModalDelete(true);
    setNumberCard(id);
  };

  const handleCloseModal = () => {
    setModalDelete(false);
  };

  const handleDeleteCard = () => {
    api
      .delete(`client/v1/cards/${numberCard}`, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        console.log("Due crt");
        handleCloseModal();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      {iss === "ROLE_CLIENT" ? <NavbarCom /> : <NavbarAdmin />}
      <Banner />
      <Container>
        {iss === "ROLE_CLIENT" || iss === "ROLE_OFFICIAL" ? (
          ""
        ) : (
          <>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-credit-card"></i>
              <span>Aprovação de cartão</span>
            </div>
            <ApprovalCard />
          </>
        )}
        <Modal isOpen={modalDelete} toggle={handleOpenModalDelete} {...args}>
          <ModalBody toggle={handleOpenModalDelete} className="text-center p-4">
            <h5 className="mb-0">Deseja realmente deletar?</h5>
            <p>Depois de confirmado os dados serão apagados e irrecuperáveis</p>
          </ModalBody>
          <ModalFooter className="p-0 flex-nowrap">
            <Button
              className="bt-delete text-danger br-bt-del btn-white fs-6 col-6 py-3 m-0 border-end"
              onClick={() => handleDeleteCard()}
            >
              Sim, deletar
            </Button>{" "}
            <Button
              className="bt-delete text-dark fs-6 br-bt-cancel col-6 py-3 m-0"
              onClick={() => handleCloseModal()}
            >
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
        {iss === "ROLE_CLIENT" ? (
          <div>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-credit-card-alt"></i>
              <span>Cartões</span>
            </div>
            <Row>
              {Array.isArray(stateCards) ? (
                stateCards.map((data, index) => (
                  <Col className="mb-2" lg="4" xs="12" key={index}>
                    <CardCredit
                      typeCard={
                        data.typeCard?.type !== null
                          ? ""
                          : data.typeCard.type === "savings"
                          ? "Poupança"
                          : data.typeCard.type === "debit"
                          ? "Débito"
                          : data.typeCard.type === "credit"
                          ? "Crédito"
                          : data.typeCard.type === "credit and debit"
                          ? "Crédito e Débito"
                          : data.typeCard.type === "savings and debit"
                          ? "Poupança e Débito"
                          : " "
                      }
                      name={data.nameComplete}
                      date={data.validatyDate}
                      numberCard={data.numberCard}
                      typeIssuer={
                        data.typeIssuer === "mastercard" ? (
                          <img src={mastercard} alt="mastercard" />
                        ) : data.typeIssuer === "visa" ? (
                          <img
                            src={visa}
                            alt="visa"
                            className="text-white"
                            style={{ width: "2rem" }}
                          />
                        ) : data.typeIssuer === "hipercard" ? (
                          <img
                            src={hipercard2}
                            alt="elo"
                            style={{ width: "3.5rem" }}
                          />
                        ) : stateCards[0].typeIssuer === "elo" ? (
                          <img src={elo} alt="elo" style={{ width: "2rem" }} />
                        ) : (
                          <img
                            src={amex}
                            alt="amex"
                            style={{ width: "2rem" }}
                          />
                        )
                      }
                    />
                    <div className="">
                      <Row>
                        <ButtonGroup>
                          <Button className="bd-edit text-center">
                            <i className="bx bx-edit text-center align-items-center me-1"></i>
                            <></>Editar
                          </Button>
                          <Button
                            className="bd-delete"
                            onClick={() =>
                              handleOpenModalDelete(data.numberCard)
                            }
                          >
                            <i className="bx bx-trash align-items-center me-1"></i>
                            Deletar
                          </Button>
                        </ButtonGroup>
                      </Row>
                    </div>
                  </Col>
                ))
              ) : (
                <CardCreditNull
                  typeCard={"Tipo do cartão"}
                  name={"Nome Completo"}
                  date={"00/00"}
                  numberCard={"0000 0000 0000 0000"}
                />
              )}
            </Row>
          </div>
        ) : (
          ""
        )}
        <Row className="p-footer mb-3">
          <Col lg="4">
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-id-card"></i>
              <span>Criar cartão</span>
            </div>
            <Card
              className="cardcreate p-card-credit card-shadow"
              onClick={() => handleUrlCreateCard()}
            >
              <div className="d-flex align-items-center justify-content-center">
                <img
                  alt="createCard"
                  src={createCard}
                  style={{ width: "18.25rem" }}
                />
              </div>
              <CardBody className="mt-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <CardTitle tag="h5" className="title-card-credit">
                      Crie o cartão do nosso banco
                    </CardTitle>
                    <CardSubtitle
                      className="subtitle-card-credit mb-2 text-muted"
                      tag="h6"
                    >
                      Crie seu cartão personalizado
                    </CardSubtitle>
                  </div>
                  <Button className="bg-transparent border-0">
                    <i className="bx bx-right-arrow-alt text-dark"></i>
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg="4">
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-id-card"></i>
              <span>Adicionar cartão</span>
            </div>
            <Card
              className="cardcreate py-5 card-shadow"
              onClick={() => handleUrlAddCard()}
            >
              <div className="d-flex align-items-center justify-content-center">
                <img
                  alt="addcard"
                  src={addCard}
                  style={{ width: "20.25rem" }}
                />
              </div>
              <CardBody className="mt-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <CardTitle tag="h5" className="title-card-credit">
                      Adicione seus cartões de outros bancos
                    </CardTitle>
                    <CardSubtitle
                      className="subtitle-card-credit mb-2 text-muted"
                      tag="h6"
                    >
                      Adicione e facilite o acesso do seus cartões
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

export default CardCreditPage;
