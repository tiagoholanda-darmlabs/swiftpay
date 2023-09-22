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
        console.log("Error autorization approve");
      });
  }, [api]);

  const handleApproveLoan = (data) => {
    const token = localStorage.getItem("token");
      api
      .post(`borrowing/v1/approve/${data.id}`, null, {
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

  const handleToDenyLoan = (data) => {
    const token = localStorage.getItem("token");
    api
      .put(`approve/v1/borrowing/false/${data}`, null, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        toast.success("Aprovação negada realizado com sucesso!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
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
          {stateLoan.map((data, index) => (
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
          ))}
        </tbody>
      </Table>
    </Card>
  );
};

export default ApprovalLoan;
