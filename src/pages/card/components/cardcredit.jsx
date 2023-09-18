import React from "react";

import { Card } from "reactstrap";

const CardCredit = (pros) => {
  const { typeCard, name, date, numberCard, typeIssuer } = pros;
  return (
    <Card id="cardcredit" className="card-credit">
      <div className="d-flex justify-content-between align-items-center">
        {typeCard}
        <div className="bg-flag">
          <img src={typeIssuer} alt="issuer" />
        </div>
      </div>
      <div className="b-card mb-2 fw-number-card">{numberCard}</div>
      <div className="d-flex justify-content-between  align-items-center">
        <div className="bg-name py-1 px-2">{name}</div>
        {date}
      </div>
    </Card>
  );
};

export default CardCredit;
