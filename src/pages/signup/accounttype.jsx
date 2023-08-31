import React, { useState } from "react";
import { Container, Col, Form, Row, Button, Card, Input } from "reactstrap";

import "../../assets/css/global.css";
import logo from "../../assets/img/logo.svg";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ChangeStepAccount } from "../../redux/actions/acconutType.actions";

import { toast, ToastContainer } from "react-toastify";

const AccounttypePage = () => {
  const [checkSavings, setCheckSavings] = useState(false);
  const [checkChain, setCheckChain] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckSavings = () => {
    if (!checkChain === false) {
      setCheckChain(false);
    }
    setCheckSavings(!checkSavings);
  };

  const handleCheckChain = () => {
    if (!checkSavings === false) {
      setCheckSavings(false);
    }
    setCheckChain(!checkChain);
  };

  const handleSubmit = (e) => {
    var pathUrl = "/vfcode";
    const savings = { accountSavings: checkSavings };
    const chain = { accountChain: checkChain };
    if ((!checkSavings === true) & (!checkChain === true)) {
      toast.warn("Escolhe o tipo de conta!", {
        position: "top-right",
        theme: "colored",
        draggable: false,
        pauseOnHover: false,
        hideProgressBar: true,
        autoClose: 1500,
      });
    } else if (!checkSavings === false) {
      dispatch(ChangeStepAccount(savings));
      navigate(pathUrl);
    } else if (!checkChain === false) {
      dispatch(ChangeStepAccount(chain));
      navigate(pathUrl);
    }
    e.preventDefault();
  };

  const handleBackStep = () => {
    var pathUrl = "/signup";
    window.location = pathUrl;
  };

  return (
    <Container className="box-login">
      <Row className="d-flex align-items-center justify-content-center max-screen">
        <Col>
          <div className="d-flex justify-content-center mb-4">
            <img src={logo} alt="logo" className="logo-signin" />
          </div>
          <div
            className="back-step d-flex align-items-center"
            onClick={() => handleBackStep()}
          >
            <i
              id="left-arr"
              className="bx bx-left-arrow-alt left-arr c-pointer"
            ></i>
            <span className="c-pointer">Voltar</span>
          </div>
          <h1 className="title-signup">Tipo de conta</h1>
          <h5 className="subtitle-singin mb-3">
            Escolha o seu tipo de conta que irá utilizar
          </h5>
          <Form onSubmit={(e) => handleSubmit(e)}>
            <div className="d-flex justify-content-center mb-4">
              <Card
                className={`d-flex justify-content-center align-items-center card-acc-type ${
                  !checkChain === true ? " " : "card-color"
                }`}
                onClick={() => handleCheckChain()}
              >
                <Input
                  type="checkbox"
                  value={checkChain}
                  onChange={(e) => setCheckChain(e.target.value)}
                  className="d-none"
                />
                <div>Conta Corrente</div>
              </Card>
            </div>
            <div className="d-flex justify-content-center mb-4">
              <Card
                className={`d-flex justify-content-center align-items-center card-acc-type ${
                  !checkSavings === true ? " " : "card-color"
                }`}
                onClick={() => handleCheckSavings()}
              >
                <Input
                  type="checkbox"
                  value={checkSavings}
                  onChange={(e) => setCheckSavings(e.target.value)}
                  className="d-none"
                />
                <div>Conta Poupança</div>
              </Card>
            </div>
            <div className="d-flex justify-content-center">
              <Button type="submit" className="bt-signin">
                <div className="d-flex justify-content-center align-items-center bt-step">
                  Continue
                  <i id="arrow" className="bx bx-right-arrow-alt"></i>
                </div>
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
      <ToastContainer />
    </Container>
  );
};

export default AccounttypePage;
