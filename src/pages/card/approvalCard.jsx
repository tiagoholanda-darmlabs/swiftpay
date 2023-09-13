import React from "react";
import { Card, Button, Row, Col } from "reactstrap";

const ApprovalCard = () => {
  return (
    <Card className="cardloan card-scroll">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Número</th>
            <th>Validade</th>
            <th>Aprovar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Nome">Tiago Bezerra Holanda</td>
            <td data-label="Número">1234 1234 1234 1234</td>
            <td data-label="Validade">03/2030</td>
            <td data-label="Aprovar" className="tb-mobile">
              <Row className="d-flex justify-content-center">
                <Col>
                  <Button className="bg-appoval me-2 bg-success">Sim</Button>
                  <Button  className="bg-appoval bg-danger">Não</Button>
                </Col>
              </Row>
            </td>
          </tr>
        </tbody>
      </table>
    </Card>
  );
};

export default ApprovalCard;
