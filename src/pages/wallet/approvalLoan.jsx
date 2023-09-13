import React from "react";
import { Card, Row, Col, Button } from "reactstrap";

const ApprovalLoan = () => {
  return (
    <Card className="cardloan card-scroll">
      <table>
        <thead>
          <tr>
            <th>CPF</th>
            <th>Nome</th>
            <th>Valor</th>
            <th>Aprovar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="CPF">000.000.000-00</td>
            <td data-label="Nome">Tiago Bezerra Holanda</td>
            <td data-label="Valor">R$ 1000,00</td>
            <td data-label="Aprovar" className="tb-mobile">
              <Row className="d-flex justify-content-center">
                <Col>
                  <Button className="bg-appoval me-2 bg-success">Sim</Button>
                  <Button className="bg-appoval bg-danger">Não</Button>
                </Col>
              </Row>
            </td>
          </tr>
        </tbody>
      </table>
    </Card>
  );
};

export default ApprovalLoan;
