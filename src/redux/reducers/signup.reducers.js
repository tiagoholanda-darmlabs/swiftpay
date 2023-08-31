import { actionTypes } from "../actions/signup.actions";

const initialState = {};

const StepSignupReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.CHANGE:
      return { ...payload};
    default:
      return state
  }
};

export default StepSignupReducer;
