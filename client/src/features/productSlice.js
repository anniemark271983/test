import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";

import axios from "axios";

export const getProducts = createAsyncThunk(
  "products/getProducts", 
  async () => {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products"
      );
      console.log(response.data)
      return response.data.products;
    } catch (error) {
      console.error(error);
    }
});


// Selectors
export const selectCompanies = state => state.companyList.company;
export const selectLoadingState = state => state.companyList.isLoading;
export const selectErrorState = state => state.companyList.hasError;

const productSlice = createSlice({
  name: "products",
  initialState: {
    product: {},
    isLoading: false,
    hasError: false
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state, action) => {
      state.isLoading = true;
      state.hasError = false;
    })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.product = action.payload;
        state.isLoading = false;
        state.hasError = false
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.hasError = true
        state.isLoading = false;
      })
  }
});

export const selectProducts = state => state.products.product;

export const { getAllProducts } = productSlice.actions;

export default productSlice.reducer;
