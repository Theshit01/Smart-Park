import { createSlice } from "@reduxjs/toolkit";

export const contractSlice = createSlice({
  name: "contract",
  initialState: {
    contractList: [],
    total: 0,
    formParams: {
      contractNo: "",
      person: "",
      tel: "",
    },
    current: 1,
    size: 10,
  },
  reducers: {
    setContractList: (state, action) => {
      state.contractList = action.payload;
    },
    setTotal: (state, action) => {
      state.total = action.payload;
    },
    setFormParams: (state, action) => {
      state.formParams = action.payload;
    },
    setCurrent: (state, action) => {
      state.current = action.payload;
    },
    setSize: (state, action) => {
      state.size = action.payload;
    },
  },
});

export const { setContractList, setTotal, setFormParams, setCurrent, setSize } =
  contractSlice.actions;
export default contractSlice.reducer;
