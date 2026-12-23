import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// ======================================================
// REGISTER
// ======================================================

export const register = createAsyncThunk(
  "user/register",

  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        "/api/v1/user/registerUser",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      return data;
    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Registration Failed",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// UPDATE PROFILE
// ======================================================

export const updateProfile = createAsyncThunk(
  "user/updateProfile",

  async (profileData, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(
        "/api/v1/password/updateProfile",
        profileData,
        {
          headers: {
            "Content-Type": "application/json",
          },

          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Profile update failed",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// UPDATE PASSWORD
// ======================================================

export const updatePassword = createAsyncThunk(
  "user/updatePassword",

  async (passwordData, { rejectWithValue }) => {
    try {
      const { data } = await axios.put(
        "/api/v1/password/updatePassword",
        passwordData,
        {
          headers: {
            "Content-Type": "application/json",
          },

          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Password update failed",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// FORGOT PASSWORD
// ======================================================

export const forgotPassword = createAsyncThunk(
  "user/forgotPassword",

  async (email, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        "/api/v1/password/forget",
        {
          email,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },

          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Failed to send reset link",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// RESET PASSWORD
// ======================================================

export const resetPassword = createAsyncThunk(
  "user/resetPassword",

  async (
    {
      token,
      password,
      confirmpassword,
    },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.post(
        `/api/v1/password/resetPassword/${token}`,

        {
          password,
          confirmpassword,
        },

        {
          headers: {
            "Content-Type": "application/json",
          },

          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Password reset failed",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// LOGIN
// ======================================================

export const login = createAsyncThunk(
  "user/login",

  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        "/api/v1/login",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },

          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Login failed. Please try again later",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// LOGOUT
// ======================================================

export const logout = createAsyncThunk(
  "user/logout",

  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        "/api/v1/logout",
        {},
        {
          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Logout failed",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// LOAD USER
// ======================================================

export const loadUser = createAsyncThunk(
  "user/loadUser",

  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(
        "/api/v1/profile",
        {
          withCredentials: true,
        }
      );

      return data;

    } catch (error) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          "Failed to load user profile",

        statusCode: error.response?.status,
      });
    }
  }
);


// ======================================================
// INITIAL STATE
// ======================================================

const initialState = {
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null,

  isAuthenticated: localStorage.getItem(
    "isAuthenticated"
  )
    ? JSON.parse(
        localStorage.getItem("isAuthenticated")
      )
    : false,

  loading: false,

  success: false,

  error: null,

  message: null,
};


// ======================================================
// SLICE
// ======================================================

const userSlice = createSlice({
  name: "user",

  initialState,

  reducers: {

    removeErrors: (state) => {
      state.error = null;
    },

    removeSuccess: (state) => {
      state.success = false;
    },

  },


  extraReducers: (builder) => {

    // ==================================================
    // REGISTER
    // ==================================================

    builder

      .addCase(register.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(register.fulfilled, (state, action) => {

        state.loading = false;
        state.success = true;
        state.error = null;

        state.user =
          action.payload?.user || null;

        state.isAuthenticated =
          Boolean(action.payload?.user);


        localStorage.setItem(
          "user",
          JSON.stringify(state.user)
        );

        localStorage.setItem(
          "isAuthenticated",
          JSON.stringify(
            state.isAuthenticated
          )
        );

      })

      .addCase(register.rejected, (state, action) => {

        state.loading = false;
        state.success = false;

        state.error =
          action.payload?.message ||
          "Registration Failed";

      });


    // ==================================================
    // LOGIN
    // ==================================================

    builder

      .addCase(login.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(login.fulfilled, (state, action) => {

        state.loading = false;
        state.success = true;
        state.error = null;

        state.user =
          action.payload?.user || null;

        state.isAuthenticated =
          Boolean(action.payload?.user);


        localStorage.setItem(
          "user",
          JSON.stringify(state.user)
        );

        localStorage.setItem(
          "isAuthenticated",
          JSON.stringify(
            state.isAuthenticated
          )
        );

      })

      .addCase(login.rejected, (state, action) => {

        state.loading = false;
        state.success = false;

        state.error =
          action.payload?.message ||
          "Login Failed";

      });


    // ==================================================
    // LOGOUT
    // ==================================================

    builder

      .addCase(logout.pending, (state) => {

        state.loading = true;
        state.error = null;

      })

      .addCase(logout.fulfilled, (state) => {

        state.loading = false;
        state.success = false;

        state.user = null;

        state.isAuthenticated = false;

        state.error = null;


        localStorage.removeItem("user");

        localStorage.removeItem(
          "isAuthenticated"
        );

      })

      .addCase(logout.rejected, (state, action) => {

        state.loading = false;

        state.error =
          action.payload?.message ||
          "Logout Failed";

      });


    // ==================================================
    // UPDATE PROFILE
    // ==================================================

    builder

      .addCase(updateProfile.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(
        updateProfile.fulfilled,
        (state, action) => {

          state.loading = false;
          state.success = true;
          state.error = null;

          state.user =
            action.payload?.user ||
            state.user;


          localStorage.setItem(
            "user",
            JSON.stringify(state.user)
          );

        }
      )

      .addCase(
        updateProfile.rejected,
        (state, action) => {

          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Profile update failed";

        }
      );


    // ==================================================
    // UPDATE PASSWORD
    // ==================================================

    builder

      .addCase(updatePassword.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(
        updatePassword.fulfilled,
        (state, action) => {

          state.loading = false;
          state.success = true;
          state.error = null;


          if (action.payload?.user) {

            state.user =
              action.payload.user;

            localStorage.setItem(
              "user",
              JSON.stringify(state.user)
            );

          }

        }
      )

      .addCase(
        updatePassword.rejected,
        (state, action) => {

          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Password update failed";

        }
      );


    // ==================================================
    // FORGOT PASSWORD
    // ==================================================

    builder

      .addCase(forgotPassword.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(
        forgotPassword.fulfilled,
        (state, action) => {

          state.loading = false;
          state.success = true;
          state.error = null;

          state.message =
            action.payload?.message || null;

        }
      )

      .addCase(
        forgotPassword.rejected,
        (state, action) => {

          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to send reset link";

        }
      );


    // ==================================================
    // RESET PASSWORD
    // ==================================================

    builder

      .addCase(resetPassword.pending, (state) => {

        state.loading = true;
        state.error = null;
        state.success = false;

      })

      .addCase(
        resetPassword.fulfilled,
        (state, action) => {

          state.loading = false;
          state.success = true;
          state.error = null;

          state.message =
            action.payload?.message || null;


          if (action.payload?.user) {

            state.user =
              action.payload.user;

            state.isAuthenticated = true;


            localStorage.setItem(
              "user",
              JSON.stringify(state.user)
            );

            localStorage.setItem(
              "isAuthenticated",
              JSON.stringify(true)
            );

          }

        }
      )

      .addCase(
        resetPassword.rejected,
        (state, action) => {

          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Password reset failed";

        }
      );


    // ==================================================
    // LOAD USER
    // ==================================================

    builder

      .addCase(loadUser.pending, (state) => {

        state.loading = true;
        state.error = null;

      })

      .addCase(
        loadUser.fulfilled,
        (state, action) => {

          state.loading = false;
          state.success = true;
          state.error = null;

          state.user =
            action.payload?.user || null;

          state.isAuthenticated =
            Boolean(action.payload?.user);


          localStorage.setItem(
            "user",
            JSON.stringify(state.user)
          );

          localStorage.setItem(
            "isAuthenticated",
            JSON.stringify(
              state.isAuthenticated
            )
          );

        }
      )

      .addCase(
        loadUser.rejected,
        (state, action) => {

          state.loading = false;
          state.success = false;

          state.error =
            action.payload?.message ||
            "Failed to load user";


          state.user = null;

          state.isAuthenticated = false;


          localStorage.removeItem("user");

          localStorage.removeItem(
            "isAuthenticated"
          );

        }
      );

  },
});


// ======================================================
// EXPORT ACTIONS
// ======================================================

export const {
  removeErrors,
  removeSuccess,
} = userSlice.actions;


// ======================================================
// EXPORT REDUCER
// ======================================================

export default userSlice.reducer;