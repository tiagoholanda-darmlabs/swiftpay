import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import Navbar from "../components/navbar";
import { Container } from "reactstrap";

const AddofficialPage = () => {
    const [titleNav] = useState("Cadastro de Funcionário")
  return (
    <>
      <Sidebar />
      <section className="home">
      <Navbar titleNav={titleNav} />
        <Container>
          <h1>official</h1>
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default AddofficialPage;
