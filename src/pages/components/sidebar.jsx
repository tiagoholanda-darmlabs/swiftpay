import React, { useState } from "react";
import logo from "../../assets/img/logo-noname.svg"

const Sidebar = () => {
  const [toggle, setToggle] = useState(true)
  
  const url = window.location.href;

  const handleOpenSidebar = () => {
    setToggle(!toggle)
    console.log(toggle)
  }
  return (
    <>
      <nav className={toggle === true ? "sidebar nav-desktop border border-end" : "sidebar nav-desktop close border border-end"}>
        <header>
          <div className="image-text">
            <span className="image">
              <img src={logo} alt="logo" />
            </span>

            <div className="text logo-text">
              <span className="name">SwiftPay</span>
              <span className="profession">Banco digital</span>
            </div>
          </div>

          <i className="bx bx-chevron-right toggle " onClick={handleOpenSidebar}></i>
        </header>

        <div className="menu-bar">
          <div className="menu">
            <li className={url === "http://localhost:3000/home" ? "nav-text li-hover" : "nav-text"}>
              <a href="/home">
                {
                  url === "http://localhost:3000/home" ? (
                    <i className="bx bxs-home-smile icon text-white"></i>
                  ) : (
                    <i className="bx bx-home-smile icon"></i>
                  )
                }
                <span className={url === "http://localhost:3000/home" ? "text text-white" : "text"}>Início</span>
              </a>
            </li>
            <li className={url === "http://localhost:3000/wallet" ? "nav-text li-hover" : "nav-text"}>
              <a href="/wallet">
                {
                  url === "http://localhost:3000/wallet" ? (
                    <i className='bx bxs-wallet icon text-white' ></i>
                    ) : (
                      <i className='bx bx-wallet icon' ></i>
                  )
                }
                <span className={url === "http://localhost:3000/wallet" ? "text text-white" : "text"}>Carteira</span>
              </a>
            </li>
            <li className={url === "http://localhost:3000/credit" ? "nav-text li-hover" : "nav-text"}>
              <a href="/credit">
                {
                  url === "http://localhost:3000/credit" ? (
                    <i className='bx bxs-credit-card-alt icon text-white' ></i>
                  ) : (
                    <i className='bx bx-credit-card-alt icon' ></i>
                  )
                }
                <span className={url === "http://localhost:3000/credit" ? "text text-white" : "text"}>Cartão</span>
              </a>
            </li>
            <li className={url === "http://localhost:3000/bell" ? "nav-text li-hover" : "nav-text"}>
              <a href="/bell">
                {
                  url === "http://localhost:3000/bell" ? (
                    <i className='bx bxs-bell icon text-white' ></i>
                  ) : (
                    <i className='bx bx-bell icon' ></i>
                  )
                }
                <span className={url === "http://localhost:3000/bell" ? "text text-white" : "text"}>Notificação</span>
              </a>
            </li>
              <li className={url === "http://localhost:3000/account" ? "nav-text li-hover" : "nav-text"}>
              <a href="/account">
                {
                  url === "http://localhost:3000/account" ? (
                    <i className='bx bxs-user icon text-white' ></i>
                    ) : (
                      <i className='bx bx-user icon' ></i>
                  )
                }
                <span className={url === "http://localhost:3000/account" ? "text text-white" : "text"}>Conta</span>
              </a>
            </li>
          </div>
        </div>
      </nav>
      
    </>
  );
};

export default Sidebar;
