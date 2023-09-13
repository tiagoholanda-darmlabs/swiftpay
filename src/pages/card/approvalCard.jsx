import React from "react";
import { Card, Button, Col } from "reactstrap";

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
            <td data-label="Aprovar" className="d-flex">
                <Col>
                  <Button className="bg-appoval">Sim</Button>
                </Col>
                <Col>
                  <Button>Não</Button>
                </Col>
            </td>
          </tr>
          <tr>
            <td data-label="Nome">Tiago Bezerra Holanda</td>
            <td data-label="Número">1234 1234 1234 1234</td>
            <td data-label="Validade">03/2030</td>
            <td data-label="Aprovar">sim - não</td>
          </tr>
          <tr>
            <td data-label="Nome">Tiago Bezerra Holanda</td>
            <td data-label="Número">1234 1234 1234 1234</td>
            <td data-label="Validade">03/2030</td>
            <td data-label="Aprovar">sim - não</td>
          </tr>
          <tr>
            <td data-label="Nome">Tiago Bezerra Holanda</td>
            <td data-label="Número">1234 1234 1234 1234</td>
            <td data-label="Validade">03/2030</td>
            <td data-label="Aprovar">sim - não</td>
          </tr>
        </tbody>
      </table>
    </Card>
  );
};

export default ApprovalCard;
