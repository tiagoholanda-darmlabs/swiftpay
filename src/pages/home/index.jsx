import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";
import { Container } from "reactstrap";

const HomePage = () => {
  const [titleNav] = useState("Início");
  
  return (
    <>
      <Sidebar/> 
      <section className="home">
        <Navbar titleNav={titleNav} />
          <Container>
            <h1>text</h1>
          </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default HomePage;
