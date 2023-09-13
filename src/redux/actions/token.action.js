export const actionTypes = {
  CHANGE: "CHANGE_TOKEN",
};

export const ChangeToken = (value) => async (dispatch) => {
  return dispatch({
    type: actionTypes.CHANGE,
    payload: value,
  });
};
