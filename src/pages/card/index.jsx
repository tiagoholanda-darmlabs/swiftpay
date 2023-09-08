import React, { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import SidebarMobile from "../components/sidebar.mobile";

import { Container, Button, Row } from "reactstrap";
import CardCredit from "./components/cardcredit";

const CardCreditPage = () => {
  const [titleNav] = useState("Cartão");
  const [typeCard] = useState("Débito");
  const [name] = useState("Tiago Bezerra Holanda");
  const [date] = useState("09/2004");
  const [numberCard] = useState("1234 1234 1234 1223");
  const [isShowMore, setIsShowMore] = useState(false);

  const toggleReadMoreLess = () => {
    setIsShowMore(!isShowMore);
  };

  return (
    <>
      <Sidebar />
      <section className="home">
        <Navbar titleNav={titleNav} />
        <Container>
          <div>
            <div className="my-4 d-flex align-items-center gap-2">
              <i className="bx bx-money"></i>
              <span>Criar cartão</span>
            </div>
            <div className="mb-2">
              <CardCredit
                typeCard={typeCard}
                name={name}
                date={date}
                numberCard={numberCard}
              />
            </div>
            {isShowMore && (
              <>
                <div className="mb-2">
                  <CardCredit
                    typeCard={typeCard}
                    name={name}
                    date={date}
                    numberCard={numberCard}
                  />
                </div>
                <div className="mb-2">
                  <CardCredit
                    typeCard={typeCard}
                    name={name}
                    date={date}
                    numberCard={numberCard}
                  />
                </div>
              </>
            )}
          </div>
          <div className="d-flex justify-content-center">
            <button onClick={toggleReadMoreLess}>
              {isShowMore ? "Read Less" : "Read More"}
            </button>
          </div>
          <br />
          <br />
          <br />
          <br />
          <br />
        </Container>
      </section>
      <SidebarMobile />
    </>
  );
};

export default CardCreditPage;
