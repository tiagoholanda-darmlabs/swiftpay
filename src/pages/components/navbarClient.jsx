import React, { useEffect, useState } from "react";
import logo from "../../assets/img/logo-noname.svg";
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

const NavbarCom = (args) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("");

  const url = window.location.href;
  useEffect(() => {
    if (url === "http://localhost:3000/home") {
      setActiveItem("home");
    } else if (url === "http://localhost:3000/wallet") {
      setActiveItem("wallet");
    } else if (url === "http://localhost:3000/credit") {
      setActiveItem("credit");
    } else if (url === "http://localhost:3000/account") {
      setActiveItem("account");
    }
  }, [url]);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="nav-desktop">
      <Container fluid>
        <Navbar
          className="bg-white mt-3 rounded-3 nav-lg"
          expand="lg"
          {...args}
        >
          <NavbarBrand href="/" className="d-flex align-items-center">
            <img src={logo} style={{ width: "3rem" }} alt="logo" />{" "}
            <span className="font-nav">SwiftPay</span>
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

export default NavbarCom;
