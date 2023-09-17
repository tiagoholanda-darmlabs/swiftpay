import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import Banner from "../components/banner";
import loan from "../../assets/img/Banknote-amico.svg";
import ApprovalLoan from "./approvalLoan";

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

const WalletPage = (args) => {
  const [titleNav] = useState("Carteira");
  const [modal, setmodal] = useState(false);
  const [rangeValue, setRangeValue] = useState(500);

  const handleUrlLoan = () => {
    setmodal(!modal);
  };
  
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
          <div className="my-4 d-flex align-items-center gap-2">
            <i className="bx bx-money"></i>
            <span>Aprovação de Empréstimo</span>
          </div>
          <ApprovalLoan />
          <Row className="p-footer">
            <Col lg="4">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-money"></i>
                <span>Empréstimo</span>
              </div>
              <Card className="cardcreate py-5" onClick={() => handleUrlLoan()}>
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
              <Card className="cardloan">
                <Table borderless hover>
                  <thead>
                    <tr>
                      <th>Status</th>
                      <th>Valor</th>
                      <th className="d-flex justify-content-end">Emissão</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="approved">Aprovado</div>
                      </td>
                      <td>R$ 10000,00</td>
                      <td className="d-flex justify-content-end">12/08/2021</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="analysis">Análise</div>
                      </td>
                      <td>R$ 50000,00</td>
                      <td className="d-flex justify-content-end">12/08/2021</td>
                    </tr>
                    <tr>
                      <td>
                        <div className="disapproved">Reprovado</div>
                      </td>
                      <td>R$ 5000,00</td>
                      <td className="d-flex justify-content-end">12/08/2021</td>
                    </tr>
                  </tbody>
                </Table>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default WalletPage;
