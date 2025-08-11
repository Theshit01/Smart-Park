import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "form",
  initialState: {
    userData: {},
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    resetUserData: (state) => {
      state.userData = {};
    },
  },
});

export const { setUserData, resetUserData } = userSlice.actions;

export default userSlice.reducer;
