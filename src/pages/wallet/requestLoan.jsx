import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button, Table } from "reactstrap";
import { toast } from "react-toastify";

const RequestLoan = () => {
  const [stateLoan, setStateLoan] = useState([]);
  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    api
      .get("borrowing/v1/getAll", {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        setStateLoan(e.data);
      })
      .catch((err) => {
      console.log("Não autorizado")
      });
  }, [api]);

  const handleApproveLoan = (data) => {
    console.log(data);
    const token = localStorage.getItem("token");
    api
      .post(`borrowing/v1/approve/${data.id}`, {
        headers: {
          Authorization: token,
        },
      })
      .then(() => {
        toast.success("Aprovação realizado com sucesso!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      })
      .catch(() => {
        return null;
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
                <td data-label="CPF">{data.cpf}</td>
                <td data-label="Valor">R$ {data.quantity}</td>
                <td data-label="Aprovar" className="tb-mobile">
                  <Row className="d-flex justify-content-center">
                    <Col>
                      <Button
                        className="bg-appoval me-2 bg-success"
                        onClick={() => handleApproveLoan(data)}
                      >
                        Solicitar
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

export default RequestLoan;
