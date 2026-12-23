import { createSlice } from "@reduxjs/toolkit";

// =====================================================
// GET CART FROM LOCAL STORAGE
// =====================================================

const getCartFromStorage = () => {
  try {
    const cart = localStorage.getItem("cart");

    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    return [];
  }
};

// =====================================================
// GET SHIPPING INFO
// =====================================================

const getShippingInfoFromStorage = () => {
  try {
    const shippingInfo =
      localStorage.getItem("shippingInfo");

    return shippingInfo
      ? JSON.parse(shippingInfo)
      : {};
  } catch (error) {
    return {};
  }
};

// =====================================================
// CALCULATE TOTALS
// =====================================================

const calculateTotals = (cartItems) => {
  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc +
      Number(item.price) *
        Number(item.quantity),
    0
  );

  const shipping = subtotal > 0 ? 0 : 0;

  const tax = subtotal * 0.18;

  const total =
    subtotal +
    shipping +
    tax;

  return {
    subtotal,
    shipping,
    tax,
    total,
  };
};

// =====================================================
// INITIAL DATA
// =====================================================

const initialCart =
  getCartFromStorage();

const initialShippingInfo =
  getShippingInfoFromStorage();

const initialTotals =
  calculateTotals(initialCart);

// =====================================================
// SLICE
// =====================================================

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cartItems: initialCart,

    shippingInfo:
      initialShippingInfo,

    subtotal:
      initialTotals.subtotal,

    shipping:
      initialTotals.shipping,

    tax:
      initialTotals.tax,

    total:
      initialTotals.total,
  },

  reducers: {
    // =================================================
    // ADD TO CART
    // =================================================

    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem =
        state.cartItems.find(
          (item) =>
            item._id === product._id
        );

      if (existingItem) {
        if (
          existingItem.quantity >=
          existingItem.stock
        ) {
          return;
        }

        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          _id: product._id,

          name: product.name,

          price: Number(
            product.price
          ),

          mrp:
            Number(product.mrp) ||
            Number(product.price),

          image:
            product.image,

          stock:
            Number(product.stock),

          quantity: 1,
        });
      }

      const totals =
        calculateTotals(
          state.cartItems
        );

      state.subtotal =
        totals.subtotal;

      state.shipping =
        totals.shipping;

      state.tax =
        totals.tax;

      state.total =
        totals.total;

      localStorage.setItem(
        "cart",
        JSON.stringify(
          state.cartItems
        )
      );
    },

    // =================================================
    // INCREASE
    // =================================================

    increaseQuantity: (
      state,
      action
    ) => {
      const item =
        state.cartItems.find(
          (item) =>
            item._id ===
            action.payload
        );

      if (!item) return;

      if (
        item.quantity >=
        item.stock
      ) {
        return;
      }

      item.quantity += 1;

      const totals =
        calculateTotals(
          state.cartItems
        );

      state.subtotal =
        totals.subtotal;

      state.shipping =
        totals.shipping;

      state.tax =
        totals.tax;

      state.total =
        totals.total;

      localStorage.setItem(
        "cart",
        JSON.stringify(
          state.cartItems
        )
      );
    },

    // =================================================
    // DECREASE
    // =================================================

    decreaseQuantity: (
      state,
      action
    ) => {
      const item =
        state.cartItems.find(
          (item) =>
            item._id ===
            action.payload
        );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      }

      const totals =
        calculateTotals(
          state.cartItems
        );

      state.subtotal =
        totals.subtotal;

      state.shipping =
        totals.shipping;

      state.tax =
        totals.tax;

      state.total =
        totals.total;

      localStorage.setItem(
        "cart",
        JSON.stringify(
          state.cartItems
        )
      );
    },

    // =================================================
    // REMOVE
    // =================================================

    removeFromCart: (
      state,
      action
    ) => {
      state.cartItems =
        state.cartItems.filter(
          (item) =>
            item._id !==
            action.payload
        );

      const totals =
        calculateTotals(
          state.cartItems
        );

      state.subtotal =
        totals.subtotal;

      state.shipping =
        totals.shipping;

      state.tax =
        totals.tax;

      state.total =
        totals.total;

      localStorage.setItem(
        "cart",
        JSON.stringify(
          state.cartItems
        )
      );
    },

    // =================================================
    // SAVE SHIPPING INFO
    // =================================================

    saveShippingInfo: (
      state,
      action
    ) => {
      state.shippingInfo =
        action.payload;

      localStorage.setItem(
        "shippingInfo",
        JSON.stringify(
          action.payload
        )
      );
    },

    // =================================================
    // CLEAR SHIPPING INFO
    // =================================================

    clearShippingInfo: (
      state
    ) => {
      state.shippingInfo = {};

      localStorage.removeItem(
        "shippingInfo"
      );
    },

    // =================================================
    // CLEAR CART
    // =================================================

    clearCart: (state) => {
      state.cartItems = [];

      state.subtotal = 0;
      state.shipping = 0;
      state.tax = 0;
      state.total = 0;

      localStorage.removeItem(
        "cart"
      );
    },

    // =================================================
    // CLEAR AFTER ORDER
    // =================================================

    clearCartAfterOrder: (
      state
    ) => {
      state.cartItems = [];

      state.shippingInfo = {};

      state.subtotal = 0;
      state.shipping = 0;
      state.tax = 0;
      state.total = 0;

      localStorage.removeItem(
        "cart"
      );

      localStorage.removeItem(
        "shippingInfo"
      );
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  saveShippingInfo,
  clearShippingInfo,
  clearCartAfterOrder,
} = cartSlice.actions;

export default cartSlice.reducer;