import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";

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
import CardCredit from "./components/cardcredit";

import createCard from "../../assets/img/Credit card-rafiki.svg";
import addCard from "../../assets/img/Credit card-amico.svg";

import banner from "../../assets/img/banner.svg";
import logo from "../../assets/img/logo-noname.svg";

const CardCreditPage = () => {
  const [titleNav] = useState("Cartão");
  const [typeCard] = useState("Débito");
  const [name] = useState("Tiago Bezerra Holanda");
  const [date] = useState("09/2004");
  const [numberCard] = useState("1234 1234 1234 1223");
  const [isShowMore, setIsShowMore] = useState(false);

  const toggleReadMoreLess = () => {
    setIsShowMore(!isShowMore);
  };

  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <div className="banner align-items-center justify-content-center">
          <div className="blur-banner">
            <img src={banner} alt="banner" className="banner-img" />
          </div>
          <div className="centered d-flex align-items-center">
            <div>
              <img src={logo} alt="logo" className="logo-banner" />
            </div>
            <div>
              <span className="fw-banner">SwiftPay</span>
              <br />
              <span className="sfw-banner">Banco digital</span>
            </div>
          </div>
        </div>
        <Container>
          <div>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Criar cartão</span>
            </div>
            <div className="mb-2">
              <CardCredit
                typeCard={typeCard}
                name={name}
                date={date}
                numberCard={numberCard}
              />
            </div>
            {isShowMore && (
              <>
                <div className="mb-2">
                  <CardCredit
                    typeCard={typeCard}
                    name={name}
                    date={date}
                    numberCard={numberCard}
                  />
                </div>
                <div className="mb-2">
                  <CardCredit
                    typeCard={typeCard}
                    name={name}
                    date={date}
                    numberCard={numberCard}
                  />
                </div>
              </>
            )}
          </div>
          <div className="d-flex justify-content-center">
            <Button onClick={toggleReadMoreLess} className="read-more">
              {isShowMore ? (
                <i class="bx bx-chevron-up"></i>
              ) : (
                <i class="bx bx-chevron-down"></i>
              )}
            </Button>
          </div>
          <Row className="p-footer">
            <Col ls="4">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Criar cartão</span>
              </div>
              <Card className="cardcreate p-card-credit">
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
                      <i class="bx bx-right-arrow-alt text-dark"></i>
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col ls="6">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Adicionar cartão</span>
              </div>
              <Card className="cardcreate py-5">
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

export default CardCreditPage;
