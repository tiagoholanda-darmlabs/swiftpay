export const actionTypes = {
  CHANGE: "CHANGE_STEPTWO_PDATA",
};

export const ChangeStepPData = (value) => async (dispath) => {
  return dispath({
    type: actionTypes.CHANGE,
    payload: value,
  });
};
