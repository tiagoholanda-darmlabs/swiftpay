import React from "react";
import { Card } from "reactstrap";

const ApprovalAccount = () => {
  return (
    <Card className="cardloan card-scroll">
      <table>
        <thead>
          <tr>
            <th>Account</th>
            <th>Due Date</th>
            <th>Amount</th>
            <th>Period</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Account">Visa - 3412</td>
            <td data-label="Due Date">04/01/2016</td>
            <td data-label="Amount">$1,190</td>
            <td data-label="Period">03/01/2016 - 03/31/2016</td>
          </tr>
          <tr>
            <td data-label="Account">
              Visa - 6076
            </td>
            <td data-label="Due Date">03/01/2016</td>
            <td data-label="Amount">$2,443</td>
            <td data-label="Period">02/01/2016 - 02/29/2016</td>
          </tr>
          <tr>
            <td data-label="Account">
              Corporate AMEX
            </td>
            <td data-label="Due Date">03/01/2016</td>
            <td data-label="Amount">$1,181</td>
            <td data-label="Period">02/01/2016 - 02/29/2016</td>
          </tr>
          <tr>
            <td data-label="Acount">
              Visa - 3412
            </td>
            <td data-label="Due Date">02/01/2016</td>
            <td data-label="Amount">$842</td>
            <td data-label="Period">01/01/2016 - 01/31/2016</td>
          </tr>
        </tbody>
      </table>
    </Card>
  );
};

export default ApprovalAccount;
