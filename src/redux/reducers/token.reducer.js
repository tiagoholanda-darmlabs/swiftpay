import { actionTypes } from "../actions/token.action";

const initialState = {};

const TokenReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.CHANGE:
      return { ...payload };
    default:
      return state;
  }
};

export default TokenReducer;
