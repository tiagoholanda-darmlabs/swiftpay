import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button, Table } from "reactstrap";
import { toast } from "react-toastify";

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
      .catch(() => {
        toast.error("Cadastro realizado com sucesso!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      });
  }, [api]);

  const handleApproveLoan = (data) => {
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
    const token = localStorage.getItem("token");
    api
      .put(`approve/v1/borrowing/false/${data}`, {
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

  return (
    <Card className="cardloan card-shadow card-scroll">
      <Table borderless hover>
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
                      <Button
                        className="bg-appoval me-2 bg-success"
                        onClick={() => handleApproveLoan(data.id)}
                      >
                        Sim
                      </Button>
                      <Button
                        className="bg-appoval bg-danger"
                        onClick={() => handleToDenyLoan(data.id)}
                      >
                        Não
                      </Button>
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
      </Table>
    </Card>
  );
};

export default ApprovalLoan;
