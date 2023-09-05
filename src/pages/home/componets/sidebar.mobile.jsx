import React from "react";
import { Row } from "reactstrap";

function SidebarMobile() {
  return (
    <div className="nav-mobile">
        <Row className="fixed-bottom bg-danger px-3">
          <div className="d-flex justify-content-between"> 
            <span>Início</span>
            <span>Carteira</span>
            <span>Cartão</span>
            <span>Notificação</span>
            <span>Conta</span>
          </div>
        </Row>
    </div>
  );
}

export default SidebarMobile;
