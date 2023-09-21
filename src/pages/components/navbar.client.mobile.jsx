import React from "react";
import logo from "../../assets/img/logo-noname.svg";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Container,
} from "reactstrap";

const NavbarComMobile = (pros) => {

  const { titleNav } = pros;

  return (
    <div>
      <Container fluid>
        <Navbar
          className="bg-white mt-3 rounded-3 nav-lg"
        >
          <NavbarBrand href="/" className="d-flex align-items-center">
            <img src={logo} style={{ width: "3rem" }} alt="logo" />{" "}
            <span className="font-nav">SwiftPay</span>
          </NavbarBrand>
            <Nav className="ms-auto" navbar>
              <NavItem className="me-1">
                <NavLink href="/home">
                  <div
                    clas
                  >
                    <i className="bx bx-home icon"></i>
                    <span className="font-items">{titleNav}</span>
                  </div>
                </NavLink>
              </NavItem>
            </Nav>
        </Navbar>
      </Container>
    </div>
  );
};

export default NavbarComMobile;
