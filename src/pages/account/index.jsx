import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";

import { Container } from "reactstrap";

const AccountPage = () => {
  const [titleNav] = useState("Conta")
  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Container>
          <h1>Account</h1>
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default AccountPage;
