import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button } from "reactstrap";

const ApprovalLoan = () => {
  const [stateLoan, setStateLoan] = useState([]);
  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    api
      .get("approve/v1/borrowing/getAll", {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        setStateLoan(e.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleApproveLoan = (data) => {
    console.log(data)
    const token = localStorage.getItem("token");
    api
      .put(`approve/v1/borrowing/true/${data}`, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        console.log("Deu crt");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleToDenyLoan = (data) => {
  }

  return (
    <Card className="cardloan card-scroll">
      <table>
        <thead>
          <tr>
            <th>CPF</th>
            <th>Valor</th>
            <th>Aprovar</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(stateLoan) && stateLoan !== undefined ? (
            stateLoan.map((data, index) => (
              <tr key={index}>
                <td data-label="CPF">{data.borrowing?.cpf}</td>
                <td data-label="Valor">R$ {data.borrowing?.quantity}</td>
                <td data-label="Aprovar" className="tb-mobile">
                  <Row className="d-flex justify-content-center">
                    <Col>
                      <Button className="bg-appoval me-2 bg-success" onClick={() => handleApproveLoan(data.id)}>
                        Sim
                      </Button>
                      <Button className="bg-appoval bg-danger">Não</Button>
                    </Col>
                  </Row>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td data-label="Vazio">
                <Col className="text-center mb-5">
                  Nenhum resultado encontrado.
                </Col>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Card>
  );
};

export default ApprovalLoan;
