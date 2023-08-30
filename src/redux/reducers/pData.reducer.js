import { actionTypes } from "../actions/signup.actions";

const initialState = {};

const StepPDataReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.CHANGE:
      return {...state, ...payload};
    default:
      return state
  }
};

export default StepPDataReducer;
