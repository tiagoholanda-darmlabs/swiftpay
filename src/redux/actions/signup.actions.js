export const actionTypes = {
  CHANGE: "CHANGE_STEPONE_SIGNUP",
};

export const ChangeStepSinup = (value) => async (dispath) => {
  return dispath({
    type: actionTypes.CHANGE,
    payload: value,
  });
};
