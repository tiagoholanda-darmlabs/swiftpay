import React, { useEffect, useState } from "react";
import logo from "../../assets/img/logo-noname.svg";
import jwtDecode from "jwt-decode";
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Container,
} from "reactstrap";

const NavbarAdmin = (args) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("");
  const [iss, setIss] = useState("");

  const token = localStorage.getItem("token");
  const url = window.location.href;

  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
    if (url === "http://localhost:3000/home") {
      setActiveItem("home");
    } else if (url === "http://localhost:3000/wallet") {
      setActiveItem("wallet");
    } else if (url === "http://localhost:3000/credit") {
      setActiveItem("credit");
    } else if (url === "http://localhost:3000/account") {
      setActiveItem("account");
    }
  }, [url, token]);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <div>
      <Container fluid>
        <Navbar
          className="bg-white mt-3 rounded-3 nav-lg"
          expand="lg"
          {...args}
        >
          <NavbarBrand href="/" className="d-flex align-items-center">
            <img src={logo} style={{ width: "3rem" }} alt="logo" />{" "}
            <div className="">
              <div className="font-nav-off">SwiftPay</div>
              <div className="subfont-nav">
                {iss === "ROLE_BOSS"
                  ? "Diretor"
                  : iss === "ROLE_ADMIN"
                  ? "Administrador"
                  : "Funcionário"}
              </div>
            </div>
          </NavbarBrand>
          <NavbarToggler onClick={toggle} />
          <Collapse isOpen={isOpen} navbar>
            <Nav className="ms-auto" navbar>
              <NavItem className="me-1">
                <NavLink href="/home">
                  <div
                    className={
                      activeItem === "home"
                        ? "d-flex align-items-center active-item"
                        : "d-flex align-items-center"
                    }
                  >
                    <i className="bx bx-home icon"></i>
                    <span className="font-items">Início</span>
                  </div>
                </NavLink>
              </NavItem>
              <NavItem className="me-1">
                <NavLink href="/wallet">
                  <div
                    className={
                      activeItem === "wallet"
                        ? "d-flex align-items-center active-item"
                        : "d-flex align-items-center"
                    }
                  >
                    <i className="bx bx-wallet-alt icon"></i>
                    <span className="font-items">Carteira</span>
                  </div>
                </NavLink>
              </NavItem>
              <NavItem className="me-1">
                <NavLink href="/credit">
                  <div
                    className={
                      activeItem === "credit"
                        ? "d-flex align-items-center active-item"
                        : "d-flex align-items-center"
                    }
                  >
                    <i className="bx bx-credit-card-alt icon"></i>
                    <span className="font-items">Cartão</span>
                  </div>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="/account">
                  <div
                    className={
                      activeItem === "account"
                        ? "d-flex align-items-center active-item"
                        : "d-flex align-items-center"
                    }
                  >
                    <i className="bx bx-user icon"></i>
                    <span className="font-items">Conta</span>
                  </div>
                </NavLink>
              </NavItem>
            </Nav>
          </Collapse>
        </Navbar>
      </Container>
    </div>
  );
};

export default NavbarAdmin;
