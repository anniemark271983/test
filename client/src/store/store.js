import { configureStore } from "@reduxjs/toolkit";
import authReducers from "../features/authSlice";
import productReducers from "../features/productSlice";


const store = configureStore({
  reducer: {
    users: authReducers,
    products: productReducers,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export default store;
