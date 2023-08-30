export const actionTypes = {
  CHANGE: "CHANGE_STEPTREE_ADDRESS",
};

export const ChangeStepAddress = (value) => async (dispatch) => {
  return dispatch({
    type: actionTypes.CHANGE,
    payload: value,
  });
};
