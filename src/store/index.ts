import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./modules/authSlice";
import userSlice from "./modules/userSlice";
import contractSlice from "./modules/contractSlice";

const store = configureStore({
  reducer: {
    authSlice,
    userSlice,
    contractSlice,
  },
});

export default store;
