import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card, Button, Row, Col, Table } from "reactstrap";

const ApprovalCard = () => {
  const [approveCards, setApproveCards] = useState([]);
  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    api
      .get("approve/v1/cards/getAll", { headers: { Authorization: token } })
      .then((e) => {
        var arr = [];
        for (var i = 0; i < e.data.length; i++) {
          if (e.data[i].isApproved === false) {
            arr.push(e.data[i]);
          }
        }
        setApproveCards(arr);
      })
      .catch((err) => console.log(err));
  }, [api, token]);

  const handleApproveCard = (data) => {
    console.log(data);
    api
      .put(`approve/v1/cards/true/${data.id}`, null, {
        headers: { Authorization: token },
      })
      .then((e) => {
        console.log("Aprovado", e);
      })
      .catch((err) => console.log(err));
  };

  return (
    <Card className="cardloan card-scroll card-shadow">
      <Table borderless hover>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Número</th>
            <th>Validade</th>
            <th>Aprovar</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(approveCards) && approveCards !== undefined ? (
            approveCards.map((data, index) => (
              <tr key={index}>
                <td data-label="Nome">{data.card.nameComplete}</td>
                <td data-label="Número">{data.card.numberCard}</td>
                <td data-label="Validade">{data.card.validityDate}</td>
                <td data-label="Aprovar" className="tb-mobile">
                  <Row className="d-flex justify-content-center">
                    <Col>
                      <Button
                        className="bg-appoval me-2 bg-success"
                        onClick={() => handleApproveCard(data)}
                      >
                        Sim
                      </Button>
                      <Button className="bg-appoval bg-danger">Não</Button>
                    </Col>
                  </Row>
                </td>
              </tr>
            ))
          ) : (
            <td data-label="Vazio">
              <Col className="text-center mb-5">
                Nenhum resultado encontrado.
              </Col>
            </td>
          )}
        </tbody>
      </Table>
    </Card>
  );
};

export default ApprovalCard;
