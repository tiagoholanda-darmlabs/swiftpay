import React, { useEffect, useState } from "react";
import logo from "../../assets/img/logo-noname.svg";
import jwtDecode from "jwt-decode";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Container,
} from "reactstrap";

const NavbarMobile = (pros) => {
  const [iss, setIss] = useState("");

  const { titleNav } = pros;

  const token = localStorage.getItem("token");

  useEffect(() => {
    const issToken = jwtDecode(token);
    setIss(issToken.iss);
  }, [token]);

  return (
    <div>
      <Container fluid>
        <Navbar
          className="bg-white mt-3 rounded-3 nav-lg"
          expand="lg"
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
          <Nav className="ms-auto" navbar>
            <NavItem className="me-1">
              <NavLink href="/home">
                <div>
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

export default NavbarMobile;
