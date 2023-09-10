import React from 'react';

import banner from "../../assets/img/banner.svg";
import logo from "../../assets/img/logo-noname.svg";

const Banner = () => {
    return ( 
        <div className="banner align-items-center justify-content-center">
          <div className="blur-banner">
            <img src={banner} alt="banner" className="banner-img" />
          </div>
          <div className="centered d-flex align-items-center">
            <div>
              <img src={logo} alt="logo" className="logo-banner" />
            </div>
            <div>
              <span className="fw-banner">SwiftPay</span>
              <br />
              <span className="sfw-banner">Banco digital</span>
            </div>
          </div>
        </div>
     );
}
 
export default Banner;