import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi } from "@/lib/api/apiMethods";

export const loginUser = createAsyncThunk(
  "login/loginUser", async (formData, { rejectWithValue }) => {
    try {
      const response = await postApi("/auth/login", formData);
      const token = response.data.accessToken;
      const user = response.data.user; 
      if (token) {
        localStorage.setItem("token", token);
      }
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      }
      if (user?.companyIds?.length > 0) {
        localStorage.setItem("companyId", user.companyIds[0]);
      }
      return { token,  user };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);

const initialState = {
  email: "",
  password: "",
  user: null,
  token: null,
  loading: false,
  error: null
};

const loginSlice = createSlice({
  name: "loginSlice",
  initialState,
  reducers: {
    setField: (state, action) => {
      const { name, value } = action.payload;
      state[name] = value;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;    
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("companyId");
    }
  },

  extraReducers: (builder) => {
    builder     
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        console.log('login payload', action.payload);
        state.token = action.payload.token;
        state.user = action.payload.user;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setField, logout } = loginSlice.actions;
export default loginSlice.reducer;
