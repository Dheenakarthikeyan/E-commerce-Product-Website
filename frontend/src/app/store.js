import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/productSlice";
import userReducer from "../features/User/userSlice";
import cartReducer from "../features/Cart/CartSlice"

export const store = configureStore({
  reducer: {
    product: productReducer, // ✅ only this\
    user:userReducer,
    cart: cartReducer,
  },
});