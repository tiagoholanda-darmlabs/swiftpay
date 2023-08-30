import { actionTypes } from "../actions/acconutType.actions";

const initialState = {};

const StepAccountTypeReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.CHANGE:
      return {...state, ...payload};
    default:
      return state
  }
};

export default StepAccountTypeReducer;
