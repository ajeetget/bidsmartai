import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi } from "@/lib/api/apiMethods";

export const signupUser = createAsyncThunk(
  "signup/signupUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await postApi("/auth/signup", formData); 
        console.log("signup response", response.data);
        localStorage.setItem("token", response?.data?.accessToken);
        localStorage.setItem("user", JSON.stringify(response?.data?.user));          
      return response.data;
    }
    catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Signup failed"
      );
    }
  }
);

const initialState = {  
  user: null,
  loading: false,
  error: null
};

const signupSlice = createSlice({
  name: "signup",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(signupUser.fulfilled, (state, action) => {       
        state.loading = false;
        console.log("signup payload", action.payload);
        localStorage.setItem("token", action.payload.accessToken);
        localStorage.setItem("user", JSON.stringify(action.payload.user));    
        state.user = action.payload.user;
      })

      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setSignupField, resetSignupForm} = signupSlice.actions;
export default signupSlice.reducer;
