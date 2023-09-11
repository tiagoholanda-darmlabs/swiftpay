import React from "react";
import { Nav } from "reactstrap";

const SidebarMobile = () => {
  const url = window.location.href;
  return (
    <Nav className="nav-mobile fixed-bottom d-xs-none border border-top px-4 p-xs">
      <div className="d-flex  justify-content-between">
        <div className="d-grid text-center cp-time">
          <a href="/home">
            {url === "http://10.14.11.165:3000/home" ? (
              <i className="bx bxs-home-smile icon-xs text-dark"></i>
            ) : (
              <i className="bx bx-home-smile icon-xs text-dark"></i>
            )}
          </a>
          <span className="text-xs">Início</span>
        </div>
        <div className="d-grid text-center">
          <a href="/wallet">
            {url === "http://10.14.11.165:3000/wallet" ? (
              <i className="bx bxs-wallet icon-xs text-dark"></i>
            ) : (
              <i className="bx bx-wallet icon-xs text-dark"></i>
            )}
          </a>
          <span className="text-xs">Carteira</span>
        </div>
        <div className="d-grid text-center">
          <a href="/credit">
            {url === "http://10.14.11.165:3000/credit" ? (
              <i className="bx bxs-credit-card-alt icon-xs text-dark"></i>
            ) : (
              <i className="bx bx-credit-card-alt icon-xs text-dark"></i>
            )}
          </a>
          <span className="text-xs">Cartão</span>
        </div>
        <div className="d-grid text-center">
          <a href="/bell">
            {url === "http://10.14.11.165:3000/bell" ? (
              <i className="bx bxs-bell icon-xs text-dark"></i>
            ) : (
              <i className="bx bx-bell icon-xs text-dark"></i>
            )}
          </a>
          <span className="text-xs">Notificação</span>
        </div>
        <div className="d-grid text-center">
          <a href="/account">
            {url === "http://10.14.11.165:3000/account" ? (
              <i className="bx bxs-user icon-xs text-dark"></i>
            ) : (
              <i className="bx bx-user icon-xs text-dark"></i>
            )}
          </a>
          <span className="text-xs">Conta</span>
        </div>
      </div>
    </Nav>
  );
};

export default SidebarMobile;
