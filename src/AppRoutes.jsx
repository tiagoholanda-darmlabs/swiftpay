import React, { useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/login";
import SignupPage from "./pages/signup";
import PersonaldataPage from "./pages/signup/personaldata";
import AddressPage from "./pages/signup/address";
import AccounttypePage from "./pages/signup/accounttype";
import VerificationcodePage from "./pages/signup/verificationcode";
import HomePage from "./pages/home";
import WalletPage from "./pages/wallet";
import CardCreditPage from "./pages/card";
import BellPage from "./pages/bell";
import AccountPage from "./pages/account";
import AddCardPage from "./pages/card/addCard";
import CreateCardPage from "./pages/card/createCard";
import AddOfficialPage from "./pages/account/addOfficial";
import AddAdminPage from "./pages/account/addAdmin";
import { AuthProvider, AuthContext } from "./context/auth";
import { Spinner } from "reactstrap";

const AppRoutes = () => {
  const Private = ({ children }) => {
    const { authenticated, loading } = useContext(AuthContext);

    if (loading) {
      return (
        <div className="loading">
          <Spinner>Loading...</Spinner>
        </div>
      );
    }

    if (!authenticated) {
      return <Navigate to="/" />;
    }

    return children;
  };

  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route exact path="/" element={<LoginPage />} />
          <Route exact path="/signup" element={<SignupPage />} />
          <Route exact path="/personaldata" element={<PersonaldataPage />} />
          <Route exact path="/address" element={<AddressPage />} />
          <Route exact path="/accounttype" element={<AccounttypePage />} />
          <Route exact path="/vfcode" element={<VerificationcodePage />} />
          <Route
            exact
            path="/home"
            element={
              <Private>
                <HomePage />
              </Private>
            }
          />
          <Route
            exact
            path="/wallet"
            element={
              <Private>
                <WalletPage />
              </Private>
            }
          />
          <Route
            exact
            path="/credit"
            element={
              <Private>
                <CardCreditPage />
              </Private>
            }
          />
          <Route
            exact
            path="/bell"
            element={
              <Private>
                <BellPage />
              </Private>
            }
          />
          <Route
            exact
            path="/account"
            element={
              <Private>
                <AccountPage />
              </Private>
            }
          />
          <Route
            exact
            path="/addcard"
            element={
              <Private>
                <AddCardPage />
              </Private>
            }
          />
          <Route
            exact
            path="/createcard"
            element={
              <Private>
                <CreateCardPage />
              </Private>
            }
          />
          <Route exact path="/addofficial" element={<AddOfficialPage />} />
          <Route
            exact
            path="/addadmin"
            element={
              <Private>
                <AddAdminPage />
              </Private>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default AppRoutes;
