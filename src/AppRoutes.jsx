import React from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route
} from 'react-router-dom'
import LoginPage from './pages/login';
import SignupPage from './pages/signup';
import PersonaldataPage from './pages/signup/personaldata';
import AddressPage from './pages/signup/address';
import AccounttypePage from './pages/signup/accounttype';
import VerificationcodePage from './pages/signup/verificationcode';
import HomePage from './pages/home';
import WalletPage from './pages/wallet';
import CardCreditPage from './pages/card';
import BellPage from './pages/bell';
import AccountPage from './pages/account';
import AddCardPage from './pages/card/addCard';
import CreateCardPage from './pages/card/createCard';
import App from './pages/card/createCard';

const AppRoutes = () => {
    return ( 
        <Router>
            <Routes>
                <Route
                    exact
                    path='/home'
                    element={<HomePage />}
                />
                <Route
                    exact
                    path='/'
                    element={<LoginPage/>}
                />
                <Route
                    exact
                    path='/signup'
                    element={<SignupPage />}
                />
                <Route 
                    exact
                    path='/personaldata'
                    element={<PersonaldataPage />}
                />
                <Route
                    exact
                    path='/address'
                    element={<AddressPage/>}
                />
                <Route
                    exact
                    path='/accounttype'
                    element={<AccounttypePage/>}
                />
                <Route
                    exact
                    path='/vfcode'
                    element={<VerificationcodePage/>}
                />
                <Route 
                    exact
                    path='/wallet'
                    element={<WalletPage />}
                />
                <Route 
                    exact
                    path='/credit'
                    element={<CardCreditPage />}
                />
                <Route 
                    exact
                    path='/bell'
                    element={<BellPage />}
                />
                <Route 
                    exact
                    path='/account'
                    element={<AccountPage />}
                />
                <Route 
                    exact
                    path='/addcard'
                    element={<AddCardPage />}
                />
                <Route 
                    exact
                    path='/createcard'
                    element={<CreateCardPage />}
                />
            </Routes>
        </Router>
     );
}
 
export default AppRoutes;