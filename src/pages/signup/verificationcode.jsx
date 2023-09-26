import React, { useState, useEffect } from "react";
import {
  Container,
  Col,
  Form,
  Row,
  Button,
  FormGroup,
  Input,
  Label,
} from "reactstrap";

import "../../assets/css/global.css";
import logo from "../../assets/img/logo.svg";
import { mask } from "remask";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChangeStepSinup } from "../../redux/actions/signup.actions";
import { ChangeStepPData } from "../../redux/actions/pData.actions";
import { ChangeStepAddress } from "../../redux/actions/address.actions";
import { ChangeStepAccount } from "../../redux/actions/acconutType.actions";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

const VerificationcodePage = () => {
  const [newCode, setNewCode] = useState("");
  const [seconds, setSeconds] = useState(5);
  const [id, setId] = useState("");

  const stepOne = useSelector((session) => session.StepSignupReducer);
  const stepTwo = useSelector((session) => session.StepPDataReducer);
  const stepThree = useSelector((session) => session.StepAddressReducer);
  const stepFour = useSelector((session) => session.StepAccountTypeReducer);

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [seconds]);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleBackStep = () => {
    var pathUrl = "/accounttype";
    window.location = pathUrl;
  };

  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      cpf: stepTwo.cpf,
      nameComplete: stepTwo.nameComplete,
      email: stepOne.email,
      password: stepOne.password,
      account: [{
        typeAccount: stepFour.typeAccount,
        nameComplete: stepTwo.nameComplete,
        cpf: stepTwo.cpf,
      }],
      phone: {
        number: stepTwo.phone.number,
        ddd: stepTwo.phone.ddd,
      },
      address: {
        road: stepThree.road,
        number: Number(stepThree.number),
        cep: stepThree.cep,
        district: stepThree.district,
        city: stepThree.city,
        state: stepThree.state,
      },
    };
    const reset = {};
    if (id !== undefined && id !== null) {
      await api
        .get(`email/v1/code/${id}`)
        .then((res) => {
          const codeToString = newCode.split("-", 2);
          console.log(String(res.data.code))
          console.log(codeToString[0] + codeToString[1])
          if (String(res.data.code) === codeToString[0] + codeToString[1]) {
            console.log("Deu Certo");
          } else {
            toast.warn("Código incorreto, verifique!", {
              position: "top-right",
              theme: "colored",
              draggable: false,
              pauseOnHover: false,
              hideProgressBar: true,
              autoClose: 1500,
            });
          }
        })
        .catch((error) => {
          console.log(error);
        });
    }api
        .post("client/v1/", body)
        .then(() => {
          toast.success("Cadastro realizado com sucesso!", {
            position: "top-right",
            theme: "colored",
            draggable: false,
            pauseOnHover: false,
            hideProgressBar: true,
            autoClose: 1500,
          });
          dispatch(ChangeStepSinup(reset));
          dispatch(ChangeStepPData(reset));
          dispatch(ChangeStepAddress(reset));
          dispatch(ChangeStepAccount(reset));
          setTimeout(() => {
            navigate("/");
          }, 1000);
        })
        .catch(() => {
          toast.error("Ocorreu um erro no cadastro!", {
            position: "top-right",
            theme: "colored",
            draggable: false,
            pauseOnHover: false,
            hideProgressBar: true,
            autoClose: 1500,
          });
        });
  };

  const handleResertOTP = async () => {
    const arr = "123456789";
    var arr_n = "";
    for (let i = 0; i < 6; i++) {
      arr_n += arr[Math.floor(Math.random() * arr.length)];
    }
    var code = Number(arr_n);
    const data = {
      name: stepTwo.nameComplete,
      code: code,
      to: stepOne.email,
      subject: "Verificação de email",
    };
    const id = await api.post("email/v1/code/", data);
    console.log("resposta do post ", id);
    setId(id.data);
    setSeconds(60);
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
          <h1 className="title-signin">Código de verificação</h1>
          <h5 className="subtitle-singin mb-5">
            verifique seu e-mail, o código de verificação foi enviado para seu
            e-mail
          </h5>
          <Form onSubmit={(e) => handleSubmit(e)}>
            <FormGroup>
              <Label for="number">Digite o código de verificação</Label>
              <Input
                id="number"
                type="text"
                placeholder="000-000"
                value={newCode}
                onChange={(e) => setNewCode(mask(e.target.value, ["999-999"]))}
                required
              />
            </FormGroup>
            <div className={seconds !== 0 ? "countdown mb-5" : "mb-5"}>
              <span className="cp-time">
                {seconds > 0 ? (
                  <>
                    <span className="cd-color">Reenviar</span> em{" "}
                    {seconds < 10 ? `0${seconds}s` : `${seconds}s`}
                  </>
                ) : (
                  <span onClick={() => handleResertOTP()}>
                    <span className="cd-color">Enviar</span> em 00s
                  </span>
                )}
              </span>
            </div>
            <div className="d-flex justify-content-center">
              <Button type="submit" className="bt-signin">
                <div className="d-flex justify-content-center align-items-center bt-step">
                  Cadastrar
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

export default VerificationcodePage;
