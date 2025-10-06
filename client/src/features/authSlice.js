import { createSlice } from "@reduxjs/toolkit";




const initialState = {
  users: [
    {
      role: "customer",
      emailId: import.meta.env.VITE_USER_EMAIL,
      password: import.meta.env.VITE_USER_PASSWORD,
      isUserAuthenticated: false,
    },
    {
      role: "admin",
      emailId: import.meta.env.VITE_ADMIN_EMAIL,
      password: import.meta.env.VITE_ADMIN_PASSWORD,
      isUserAuthenticated: false,
    },
  ],
};

const authSlice = createSlice({
  initialState: initialState,
  name: "auth",
  reducers: {
    verifyLogin: (state, action) => {
      console.log(action.payload.email);
      const userState = state.users.find(
        (obj) => obj.emailId === action.payload.email
      );
      console.log(userState);
      if (userState) {
        if (userState.password === action.payload.password) {
          userState.isUserAuthenticated = true;
          console.log("user verf");
        }
      }
    },
  },
});

export const { verifyLogin } = authSlice.actions;

export default authSlice.reducer;

