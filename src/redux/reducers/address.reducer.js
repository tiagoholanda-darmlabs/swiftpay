import { actionTypes } from "../actions/address.actions";

const initialState = {};

const StepAddressReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.CHANGE:
      return { ...state, ...payload };
    default:
      return state;
  }
};

export default StepAddressReducer;
