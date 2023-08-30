import { combineReducers } from "redux";
import StepSignupReducer from "./signup.reducers";
import StepPDataReducer from "./pData.reducer";
import StepAddressReducer from "./address.reducer";
import StepAccountTypeReducer from "./accountType.reducer";

const rootReducer = combineReducers({
    StepSignupReducer,
    StepPDataReducer,
    StepAddressReducer,
    StepAccountTypeReducer
})

export default rootReducer