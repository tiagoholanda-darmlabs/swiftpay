import React, { useEffect, useState } from "react";
import NavbarCom from "../components/navbarClient";
import NavbarAdmin from "../components/navbarAdmin";
import NavbarMobile from "../components/navbar.mobile";
import SidebarMobile from "../components/sidebar.mobile";
import NavbarComMobile from "../components/navbar.client.mobile";
import Banner from "../components/banner";
import loan from "../../assets/img/Banknote-amico.svg";
import ApprovalLoan from "./approvalLoan";
import RequestLoan from "./requestLoan";
import { toast, ToastContainer } from "react-toastify";

import {
  Container,
  Button,
  CardTitle,
  CardSubtitle,
  Col,
  Card,
  CardBody,
  Row,
  Table,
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
import { mask } from "remask";
import jwtDecode from "jwt-decode";

const WalletPage = (args) => {
  const [modal, setmodal] = useState(false);
  const [rangeValue, setRangeValue] = useState(500);
  const [iss, setIss] = useState("");
  const [titleNav] = useState("Carteira");

  const token = localStorage.getItem("token");
  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
  }, [token]);

  const handleUrlLoan = () => {
    setmodal(!modal);
  };

  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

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
      <Container className="mb-5">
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
        {iss === "ROLE_CLIENT" ? (
          " "
        ) : (
          <>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Pedidos de Empréstimo</span>
            </div>
            <RequestLoan />
          </>
        )}

        {iss === "ROLE_CLIENT" || iss === "ROLE_OFFICIAL" ? (
          " "
        ) : (
          <>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Aprovação de Empréstimo</span>
            </div>
            <ApprovalLoan />
          </>
        )}
        {iss !== "ROLE_CLIENT" ? (
          " "
        ) : (
          <Row className="pb-5">
            <Col lg="4">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Empréstimo</span>
              </div>
              <Card
                className="cardcreate card-shadow py-5"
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
            <Col lg="8">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Empréstimo realizado</span>
              </div>
              <Card className="cardloan card-scroll card-shadow">
                <Table borderless hover>
                  <thead>
                    <tr>
                      <th>Status</th>
                      <th>Valor</th>
                      <th>Emissão</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td data-label="Status" className="td-mobile">
                        <div className="approved">Aprovado</div>
                      </td>
                      <td data-label="Valor">R$ 10000,00</td>
                      <td data-label="Emissão">12/08/2021</td>
                    </tr>
                    <tr>
                      <td data-label="Status" className="td-mobile">
                        <div className="analysis">Análise</div>
                      </td>
                      <td data-label="Valor">R$ 50000,00</td>
                      <td data-label="Emissão">12/08/2021</td>
                    </tr>
                    <tr>
                      <td data-label="Status" className="td-mobile">
                        <div className="disapproved">Reprovado</div>
                      </td>
                      <td data-label="Valor">R$ 5000,00</td>
                      <td data-label="Emissão">12/08/2021</td>
                    </tr>
                  </tbody>
                </Table>
              </Card>
            </Col>
          </Row>
        )}

        <ToastContainer />
      </Container>
      <SidebarMobile />
    </>
  );
};

export default WalletPage;
