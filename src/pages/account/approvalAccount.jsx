import axios from "axios";
import React, { useEffect, useState } from "react";
import { Card, Button, Row, Col } from "reactstrap";
import { toast } from "react-toastify";

const ApprovalAccount = () => {
  const [stateAccount, setStateAccount] = useState([])
  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });
  const token = localStorage.getItem("token");

  useEffect(() => {
    api
      .get("approve/v1/account/getAll", {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        setStateAccount(e.data)
      })
      .catch((err) => console.log(err));
  }, [api, token]);

  const handleApproveAccount = (data) => {
      api
      .put(`approve/v1/account/true/${data.id}`, null, {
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

  const handleToDenyAccount = (data) => {
    api
    .put(`approve/v1/account/false/${data.id}`, null, {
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
        {stateAccount.map((data, index) => (
          <tr key={index}>
            <td data-label="CPF">{data.account.cpf}</td>
            <td data-label="Agência">00000-0</td>
            <td data-label="Tipo">{data.account.tyAccount}</td>
            <td data-label="Emissão">00/00/000</td>
            <td data-label="Aprovar">
              <Row className="d-flex justify-content-center">
                <Col>
                  <Button className="bg-appoval me-2 bg-success" onClick={() => handleApproveAccount(data)}>Sim</Button>
                  <Button className="bg-appoval bg-danger" onClick={() => handleToDenyAccount(data)}>Não</Button>
                </Col>
              </Row>
            </td>
          </tr>
        ))}
        </tbody>
      </table>
    </Card>
  );
};

export default ApprovalAccount;
