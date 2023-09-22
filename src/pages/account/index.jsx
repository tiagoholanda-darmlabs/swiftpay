import React, { useState, useContext, useEffect } from "react";
import NavbarCom from "../components/navbarClient";
import NavbarComMobile from "../components/navbar.client.mobile";
import NavbarMobile from "../components/navbar.mobile";
import NavbarAdmin from "../components/navbarAdmin";
import SidebarMobile from "../components/sidebar.mobile";
import { mask } from "remask";
import account from "../../assets/img/Investment data-cuate.svg";
import ApprovalAccount from "./approvalAccount";
import { AuthContext } from "../../context/auth";
import axios from "axios";
import {toast, ToastContainer} from "react-toastify"

import {
  Container,
  Card,
  Form,
  Label,
  Input,
  FormGroup,
  Button,
  Col,
  CardBody,
  Row,
  InputGroup,
  CardTitle,
  CardSubtitle,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Table,
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import jwtDecode from "jwt-decode";

const AccountPage = (args) => {
  const [newNameComplete, setNewNameComplete] = useState("");
  const [newCpf, setNewCpf] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newCep, setNewCep] = useState("");
  const [newState, setNewState] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [newDistrict, setNewDistrict] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [checkSavings, setCheckSavings] = useState(false);
  const [checkChain, setCheckChain] = useState(false);
  const [modal, setModal] = useState(false);
  const [modalAccount, setModalAccount] = useState(false);
  const [agency, setAgency] = useState("");
  const [iss, setIss] = useState("");
  const [id, setId] = useState("");
  const [titleNav] = useState("Conta");
  const { logout } = useContext(AuthContext);

  const token = localStorage.getItem("token");
  const api = axios.create({
    baseURL: "http://localhost:8080",
  });

  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
    setId(issToken.cpf);
    api
      .get(`/client/v1/`, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        setNewNameComplete(e.data.nameComplete);
        setNewCpf(e.data.cpf);
        setNewPhone(`${e.data.phone.ddd} ` + `${e.data.phone.number}`);
        setNewCep(e.data.address.cep);
        setNewState(e.data.address.state);
        setNewCity(e.data.address.city);
        setNewAddress(e.data.address.road);
        setNewNumber(e.data.address.number);
        setNewDistrict(e.data.address.district);
      })
      .catch((err) => console.log(err));
  }, [token, api]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const body = {
      nameComplete: newNameComplete,
      email: newEmail,
      password: newPassword,
      phone: {
        number: newPhone.replace(/[0-9-()]{4}[ ]/, ""),
        ddd: newPhone.replace(/([\s]?(\d{5})[-\s]?(\d{4}))/, ""),
      },
      address: {
        road: newAddress,
        number: Number(newNumber),
        cep: newCep,
        district: newDistrict,
        city: newCity,
        state: newState,
      },
    };

    api
      .put(`/client/v1/${id}`, body, {
        headers: {
          Authorization: token,
        },
      })
      .then((e) => {
        console.log("deu crt");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const navigate = useNavigate();

  const handleShowAndHide = () => {
    setShowPass(!showPass);
  };

  const handleOpenModalAgency = () => {
    setModal(true);
  };

  const handleCloseModalAgency = () => {
    setModal(false);
  };

  const handleOpenModalCreate = () => {
    setModalAccount(true);
  };

  const handleCloseModalCreate = () => {
    setModalAccount(false);
  };

  const handleAddOffial = () => {
    navigate("/addofficial");
  };

  const handleAddAdmin = () => {
    navigate("/addadmin");
  };

  const searchCEP = () => {
    const cep = newCep?.replace(/\D/g, "");
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((res) => res.json())
      .then((data) => {
        switch (data.uf) {
          default:
            break;
          case "AC":
            setNewState("Acre");
            break;
          case "AL":
            setNewState("Alagoas");
            break;
          case "AP":
            setNewState("Amapá");
            break;
          case "AM":
            setNewState("Amazonas");
            break;
          case "BA":
            setNewState("Bahia");
            break;
          case "CE":
            setNewState("Ceará");
            break;
          case "DF":
            setNewState("Distrito Federal");
            break;
          case "ES":
            setNewState("Espírito Santo");
            break;
          case "GO":
            setNewState("Goiás");
            break;
          case "MA":
            setNewState("Maranhão");
            break;
          case "MT":
            setNewState("Mato Grosso");
            break;
          case "MS":
            setNewState("Mato Grosso do Sul");
            break;
          case "MG":
            setNewState("Minas Gerais");
            break;
          case "PA":
            setNewState("Pará");
            break;
          case "PB":
            setNewState("Paraíba");
            break;
          case "PR":
            setNewState("Paraná");
            break;
          case "PE":
            setNewState("Pernambuco");
            break;
          case "PI":
            setNewState("Piauí");
            break;
          case "RJ":
            setNewState("Rio de Janeiro");
            break;
          case "RN":
            setNewState("Rio Grande do Norte");
            break;
          case "RS":
            setNewState("Rio Grande do Sul");
            break;
          case "RO":
            setNewState("Rondônia");
            break;
          case "RR":
            setNewState("Roraima");
            break;
          case "SC":
            setNewState("Santa Catarina");
            break;
          case "SP":
            setNewState("São Paulo");
            break;
          case "SE":
            setNewState("Sergipe");
            break;
          case "TO":
            setNewState("Tocantins");
            break;
        }
        setNewCity(data.localidade);
        setNewAddress(data.logradouro);
        setNewDistrict(data.bairro);
      });
  };

  const handleSoliciteAccount = () => {
    const savings = { typeAccount: "savings" };
    const chain = { typeAccount: "chain" };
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
      api
        .post("/client/v1/approve/account", savings, {
          headers: {
            Authorization: token,
          },
        })
        .then((e) => {
          toast.success("Solicitação realizada com sucesso!", {
            position: "top-right",
            theme: "colored",
            draggable: false,
            pauseOnHover: false,
            hideProgressBar: true,
            autoClose: 1500,
          });
        })
        .catch((err) => console.log(err));
    } else if (!checkChain === false) {
      api
        .post("/client/v1/approve/account", chain, {
          headers: {
            Authorization: token,
          },
        })
        .then((e) => {
          toast.success("Solicitação realizada com sucesso!", {
            position: "top-right",
            theme: "colored",
            draggable: false,
            pauseOnHover: false,
            hideProgressBar: true,
            autoClose: 1500,
          });
          
        })
        .catch((err) => console.log(err));
    }
  };

  const handleSubmitAgency = (e) => {
    console.log(agency);
    e.preventDefault();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    logout();
  };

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

  return (
    <>
      {iss === "ROLE_CLIENT" ? (
        <>
          <div className="nav-desktop">
            <NavbarCom />
          </div>
          <div className="nav-mobile">
            <NavbarComMobile />
          </div>
        </>
      ) : (
        <>
          <div className="nav-desktop">
            <NavbarAdmin />
          </div>
          <div className="nav-mobile">
            <NavbarMobile titleNav={titleNav} />
          </div>
        </>
      )}
      <Container>
        <Modal
          centered
          isOpen={modalAccount}
          toggle={() => handleCloseModalCreate()}
          {...args}
          className="border-0"
        >
          <ModalHeader
            toggle={() => handleCloseModalCreate()}
            className="border-0 ps-4"
          >
            Crie uma nova conta
          </ModalHeader>
          <Form onSubmit={(e) => handleSubmitAgency(e)}>
            <ModalBody toggle={() => handleCloseModalCreate()} className="p-4">
              <p className="ps-2">
                Libere uma nova conta para você e terá mais vantagem em nosso
                banco
              </p>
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
            </ModalBody>
            <ModalFooter className="p-0 flex-nowrap">
              <Button
                onClick={() => handleSoliciteAccount()}
                className="bt-delete text-success br-bt-del btn-white fs-6 col-6 py-3 m-0 border-end"
              >
                Solicitar
              </Button>{" "}
              <Button
                className="bt-delete text-dark fs-6 br-bt-cancel col-6 py-3 m-0"
                onClick={() => handleCloseModalCreate()}
              >
                Cancelar
              </Button>
            </ModalFooter>
          </Form>
        </Modal>
        <Modal
          centered
          isOpen={modal}
          toggle={() => handleCloseModalAgency()}
          {...args}
          className="border-0"
        >
          <ModalHeader
            toggle={() => handleCloseModalAgency()}
            className="border-0 pb-4"
          >
            Crie agência
          </ModalHeader>
          <Form onSubmit={(e) => handleSubmitAgency(e)}>
            <ModalBody className="px-4">
              <FormGroup>
                <Label for="rangeLoan">Digite uma nova agência</Label>
                <Input
                  type="text"
                  name="number"
                  placeholder="00000-0"
                  value={agency}
                  onChange={(e) => setAgency(mask(e.target.value, ["99999-9"]))}
                  autoComplete="off"
                  required
                />
              </FormGroup>
            </ModalBody>
            <ModalFooter className="border-0">
              <Button type="submit" className="bt-account">
                Criar
              </Button>
            </ModalFooter>
          </Form>
        </Modal>
        {iss === "ROLE_CLIENT" || iss === "ROLE_OFFICIAL"  ? (
          ""
        ) : (
          <>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Aprovação de conta</span>
            </div>
            <ApprovalAccount />
          </>
        )}
        <div className="my-4 d-flex align-items-center gap-2">
          <i className="bx bx-user-circle"></i>
          <span>Dados pessoais</span>
        </div>
        <Form onSubmit={(e) => handleSubmit(e)}>
          <Card className="card-shadow">
            <CardBody>
              <Row>
                <Col lg="6">
                  <FormGroup>
                    <Label for="nameComplete">Nome Completo</Label>
                    <Input
                      id="nameComplete"
                      type="text"
                      placeholder="Nome Completo"
                      value={newNameComplete}
                      onChange={(e) => {
                        setNewNameComplete(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="3">
                  <FormGroup>
                    <Label for="CPF">CPF</Label>
                    <Input
                      id="CPF"
                      type="text"
                      placeholder="000.000.000-00"
                      value={newCpf}
                      onChange={(e) => {
                        setNewCpf(mask(e.target.value, ["999.999.999-99"]));
                      }}
                      required
                      disabled
                    />
                  </FormGroup>
                </Col>
                <Col lg="3">
                  <FormGroup>
                    <Label for="phone">Telefone</Label>
                    <Input
                      id="phone"
                      type="text"
                      placeholder="(00) 00000-0000"
                      value={newPhone}
                      onChange={(e) => {
                        setNewPhone(mask(e.target.value, ["(99) 99999-9999"]));
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup>
                    <Label for="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="exemple@exemple.com"
                      value={newEmail}
                      onChange={(e) => {
                        setNewEmail(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="6">
                  <FormGroup className="mb-0">
                    <Label for="password">Senha</Label>
                    <InputGroup>
                      <Input
                        id="password"
                        type={!showPass ? "password" : "text"}
                        placeholder="Senha"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                      <Button
                        className="show-pass"
                        onClick={() => handleShowAndHide()}
                      >
                        <div className="d-flex align-items-center justify-content-center">
                          {!showPass ? (
                            <i className="bx bx-show"></i>
                          ) : (
                            <i className="bx bx-hide"></i>
                          )}
                        </div>
                      </Button>
                    </InputGroup>
                  </FormGroup>
                </Col>
              </Row>
            </CardBody>
          </Card>
          <div className="my-4 d-flex align-items-center gap-2">
            <i className="bx bx-map"></i>
            <span>Endereço</span>
          </div>
          <Card className="card-shadow">
            <CardBody>
              <Row>
                <Col lg="4">
                  <FormGroup>
                    <Label for="CEP">CEP</Label>
                    <InputGroup>
                      <Input
                        id="CEP"
                        type="text"
                        placeholder="CEP"
                        value={newCep}
                        onChange={(e) =>
                          setNewCep(mask(e.target.value, ["99999-999"]))
                        }
                        required
                      />
                      <Button className="bt-cep" onClick={() => searchCEP()}>
                        <div className="d-flex align-items-center justify-content-center">
                          <i className="bx bx-search"></i>
                        </div>
                      </Button>
                    </InputGroup>
                  </FormGroup>
                </Col>

                <Col lg="4">
                  <FormGroup>
                    <Label for="state">Estado</Label>
                    <Input
                      id="state"
                      type="text"
                      placeholder="Estado"
                      value={newState}
                      onChange={(e) => {
                        setNewState(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="4">
                  <FormGroup>
                    <Label for="city">Cidade</Label>
                    <Input
                      id="city"
                      type="text"
                      placeholder="Cidade"
                      value={newCity}
                      onChange={(e) => {
                        setNewCity(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col lg="4">
                  <FormGroup>
                    <Label for="Address">Endereço</Label>
                    <Input
                      id="Address"
                      type="text"
                      placeholder="Rua/avendida/..."
                      value={newAddress}
                      onChange={(e) => {
                        setNewAddress(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="4">
                  <FormGroup>
                    <Label for="number">Número</Label>
                    <Input
                      id="number"
                      type="number"
                      placeholder="0000"
                      value={newNumber}
                      onChange={(e) => {
                        setNewNumber(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col lg="4">
                  <FormGroup>
                    <Label for="district">Bairro</Label>
                    <Input
                      id="district"
                      type="text"
                      placeholder="Bairro"
                      value={newDistrict}
                      onChange={(e) => {
                        setNewDistrict(e.target.value);
                      }}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col className="d-grid">
                  <div className="d-flex justify-content-end">
                    <Button type="submit" className="bt-account">
                      <div className="d-flex justify-content-center align-items-center bt-step">
                        Salvar
                      </div>
                    </Button>
                  </div>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Form>
        <div className="p-footer">
          <Row>
            <Col lg="4" xs="12">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bx-user-plus"></i>
                <span>Criar conta</span>
              </div>
              <Card
                className="cardcreate card-shadow py-5"
                onClick={() => handleOpenModalCreate()}
              >
                <div className="d-flex align-items-center justify-content-center">
                  <img alt="addcard" src={account} style={{ width: "13rem" }} />
                </div>
                <CardBody className="mt-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <CardTitle tag="h5" className="title-card-credit">
                        Crie uma nova conta
                      </CardTitle>
                      <CardSubtitle
                        className="subtitle-card-credit mb-2 text-muted"
                        tag="h6"
                      >
                        Fazer conta
                      </CardSubtitle>
                    </div>
                    <Button className="bg-transparent border-0">
                      <i className="bx bx-right-arrow-alt text-dark"></i>
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col lg="4" xs="12">
              <div className="my-4 d-flex align-items-center gap-2">
                <i className="bx bxs-bank"></i>
                <span>Contas</span>
              </div>
              <Card className="cardloan card-shadow card-scroll">
                <Table borderless hover>
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>Número</th>
                      <th>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        data-label="Status"
                        className="d-flex justify-content-between"
                      >
                        <div className="analysis">Análise</div>
                      </td>
                      <td data-label="Tipo">Corrente</td>
                      <td data-label="Ação" className="tb-mobile">
                        <span className="action-table">Entrar</span>
                      </td>
                    </tr>
                    <tr>
                      <td
                        data-label="Status"
                        className="d-flex justify-content-between"
                      >
                        <div className="approved">Aprovado</div>
                      </td>
                      <td data-label="Tipo">Corrente</td>
                      <td data-label="Ação" className="tb-mobile">
                        <span className="action-table">Entrar</span>
                      </td>
                    </tr>
                    <tr>
                      <td
                        data-label="Status"
                        className="d-flex justify-content-between"
                      >
                        <div className="disapproved">Reprovado</div>
                      </td>
                      <td data-label="Tipo">Corrente</td>
                      <td data-label="Ação" className="tb-mobile">
                        <span className="action-table">Entrar</span>
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </Card>
            </Col>
            {iss === "ROLE_CLIENT" || iss === "ROLE_OFFICIAL"  ? (
              ""
            ) : (
              <Col lg="4" xs="12">
                <div className="my-4 d-flex align-items-center gap-2">
                  <i className="bx bx-user-plus"></i>
                  <span>Criar agência</span>
                </div>
                <Card
                  className="card-agency card-shadow"
                  onClick={() => handleOpenModalAgency()}
                >
                  <CardBody>
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <CardTitle tag="h5" className="title-card-credit">
                          Agência
                        </CardTitle>
                        <CardSubtitle
                          className="subtitle-card-credit mb-2 text-muted"
                          tag="h6"
                        >
                          Crie um agência
                        </CardSubtitle>
                      </div>
                      <Button className="bg-transparent border-0">
                        <i className="bx bx-right-arrow-alt text-dark"></i>
                      </Button>
                    </div>
                  </CardBody>
                </Card>
                <div className="my-4 d-flex align-items-center gap-2">
                  <i className="bx bx-user-plus"></i>
                  <span>Cadastrar</span>
                </div>
                <Card
                  className="card-agency mb-4 card-shadow"
                  onClick={() => handleAddOffial()}
                >
                  <CardBody>
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <CardTitle tag="h5" className="title-card-credit">
                          Funcionário
                        </CardTitle>
                        <CardSubtitle
                          className="subtitle-card-credit mb-2 text-muted"
                          tag="h6"
                        >
                          Cadastre os funcionários
                        </CardSubtitle>
                      </div>
                      <Button className="bg-transparent border-0">
                        <i className="bx bx-right-arrow-alt text-dark"></i>
                      </Button>
                    </div>
                  </CardBody>
                </Card>
                <Card
                  className="card-agency cursor-p card-shadow"
                  onClick={() => handleAddAdmin()}
                >
                  <CardBody>
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <CardTitle tag="h5" className="title-card-credit">
                          Administrador
                        </CardTitle>
                        <CardSubtitle
                          className="subtitle-card-credit mb-2 text-muted"
                          tag="h6"
                        >
                          Cadastre administrador
                        </CardSubtitle>
                      </div>
                      <Button className="bg-transparent border-0">
                        <i className="bx bx-right-arrow-alt text-dark"></i>
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            )}

            <Col lg="12">
              <Card
                className="card-agency my-5 card-shadow"
                onClick={() => handleLogout()}
              >
                <CardBody>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <CardTitle tag="h5" className="title-card-credit">
                        Sair
                      </CardTitle>
                    </div>
                    <Button className="bg-transparent border-0">
                      <i className="bx bx-right-arrow-alt text-dark"></i>
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </div>
        <ToastContainer />
      </Container>
      <SidebarMobile />
    </>
  );
};

export default AccountPage;
