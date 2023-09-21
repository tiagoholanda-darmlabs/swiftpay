import React from "react";
import { Card, Button, Row, Col } from "reactstrap";

const ApprovalAccount = () => {
  return (
    <Card className="cardloan card-scroll card-shadow">
      <table>
        <thead>
          <tr>
            <th>CPF</th>
            <th>Agência</th>
            <th>Tipo</th>
            <th>Emissão</th>
            <th>Aprovar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="CPF">000.000.000-00</td>
            <td data-label="Agência">00000-0</td>
            <td data-label="Tipo">Corrente</td>
            <td data-label="Emissão">03/01/2016</td>
            <td data-label="Aprovar">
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

export default ApprovalAccount;
