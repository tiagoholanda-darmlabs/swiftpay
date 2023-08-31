import { actionTypes } from "../actions/pData.actions";

const initialState = {};

const StepPDataReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.CHANGE:
      return { ...payload};
    default:
      return state
  }
};

export default StepPDataReducer;
