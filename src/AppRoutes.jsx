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

const AppRoutes = () => {
    return ( 
        <Router>
            <Routes>
                <Route
                    exact
                    path='/'
                    element={<HomePage />}
                />
                <Route
                    exact
                    path='/login'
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
            </Routes>
        </Router>
     );
}
 
export default AppRoutes;