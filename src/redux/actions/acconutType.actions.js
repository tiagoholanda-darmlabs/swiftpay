export const actionTypes = {
    CHANGE: "CHANGE_STEPFOUR_ACCOUNTTYPE",
  };
  
  export const ChangeStepAccount = (value) => async (dispatch) => {
    return dispatch({
      type: actionTypes.CHANGE,
      payload: value,
    });
  };