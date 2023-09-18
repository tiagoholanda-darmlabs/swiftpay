import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import Banner from "../components/banner";
import CardCredit from "./components/cardcredit";
import ApprovalCard from "./approvalCard";
import { ToastContainer, toast } from "react-toastify";
import mastercard from "../../assets/img/mastercard.svg";
import visa from "../../assets/img/bxl-visa.svg";
import elo from "../../assets/img/logo_banner_a10b957a03.png";
import hipercard1 from "../../assets/img/2000px-Hipercard_logo.svg.png";
import hipercard2 from "../../assets/img/hipercard_payment_method_icon_142755.png";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardSubtitle,
  Button,
} from "reactstrap";

import createCard from "../../assets/img/Credit card-rafiki.svg";
import addCard from "../../assets/img/Credit card-amico.svg";
import axios from "axios";

const CardCreditPage = () => {
  const [titleNav] = useState("Cartão");
  const [typeCard, setTypeCard] = useState("");
  const [name] = useState("Tiago Bezerra Holanda");
  const [date] = useState("09/2004");
  const [numberCard] = useState("1234 1234 1234 1223");
  const [isShowMore, setIsShowMore] = useState(false);
  const [stateCards, setStateCards] = useState([]);

  const toggleReadMoreLess = () => {
    setIsShowMore(!isShowMore);
  };

  const handleUrlAddCard = () => {
    var pathUrl = "http://localhost:3000/addcard";
    window.location = pathUrl;
  };

  const handleUrlCreateCard = () => {
    var pathUrl = "http://localhost:3000/createcard";
    window.location = pathUrl;
  };
  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  const token = localStorage.getItem("token");

  api
    .get("client/v1/cards/cpf/111.111.111-11", {
      headers: {
        Authorization: token,
      },
    })
    .then((e) => {
      setStateCards(e.data);
    })
    .catch((e) => {
      return;
    });

  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Banner />
        <Container>
          <div className="my-4 d-flex align-items-center gap-2">
            <i className="bx bx-credit-card"></i>
            <span>Aprovação de cartão</span>
          </div>
          <ApprovalCard />
          <div>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Criar cartão</span>
            </div>
            <Row>
              {Array.isArray(stateCards) && stateCards !== undefined ? (
                stateCards.map((data, index) => (
                  <Col className="mb-2" lg="4" xs="12" key={index}>
                    <CardCredit
                      typeCard={
                        data.typeCard.type === "savings"
                          ? "Poupança"
                          : data.typeCard.type === "debit"
                          ? "Débito"
                          : data.typeCard.type === "credit"
                          ? "Crédito"
                          : data.typeCard.type === "credit and debit"
                          ? "Crédito e Débito"
                          : "Poupança e Débito"
                      }
                      name={data.nameComplete}
                      date={data.validatyDate}
                      numberCard={data.numberCard}
                      typeIssuer={
                        data.typeIssuer === "mastercard"
                          ? mastercard
                          : data.typeIssuer === "visa"
                          ? visa
                          : data.typeIssuer === "hipercard"
                          ? hipercard1
                          : elo
                      }
                    />
                  </Col>
                ))
              ) : (
                <Col className="text-center mb-5">
                  <h4>Nenhum resultado encontrado.</h4>
                </Col>
              )}
              {isShowMore && (
                <>
                  <Col className="mb-2" lg="4" xs="12">
                    <CardCredit
                      typeCard={typeCard}
                      name={name}
                      date={date}
                      numberCard={numberCard}
                      typeIssuer={elo}
                    />
                  </Col>
                  <Col className="mb-2" lg="4" xs="12">
                    <CardCredit
                      typeCard={typeCard}
                      name={name}
                      date={date}
                      numberCard={numberCard}
                    />
                  </Col>
                  <Col className="mb-2" lg="4" xs="12">
                    <CardCredit
                      typeCard={typeCard}
                      name={name}
                      date={date}
                      numberCard={numberCard}
                    />
                  </Col>
                </>
              )}
            </Row>
          </div>
          <div className="d-flex justify-content-center">
            <Button onClick={toggleReadMoreLess} className="read-more">
              {isShowMore ? (
                <i className="bx bx-chevron-up"></i>
              ) : (
                <i className="bx bx-chevron-down"></i>
              )}
            </Button>
          </div>
          <Row className="p-footer">
            <Col lg="4">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Criar cartão</span>
              </div>
              <Card
                className="cardcreate p-card-credit"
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
                <i className="bx bx-money"></i>
                <span>Adicionar cartão</span>
              </div>
              <Card
                className="cardcreate py-5"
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
      </section>
      <SidebarMobile />
    </>
  );
};

export default CardCreditPage;
