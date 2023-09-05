import React from "react";
import {
    Nav,
    NavItem,
    NavLink,
} from "reactstrap"
import logo from "../../../assets/img/logo-noname.svg"

const Navbar = (pros) => {

  const {titleNav} = pros
  
  return (
    <Nav className="justify-content-between border border-start-0">
      <NavItem>
        <NavLink disabled className="ft-nav">
          {titleNav}
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink disabled>
          <img src={logo} alt="logo" className="logo-nav"/>
        </NavLink>
      </NavItem>
    </Nav>
  );
};

export default Navbar;
