// store/companySlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi, getApi, patchApi } from "@/lib/api/apiMethods";

/* ==============================
   CREATE COMPANY
============================== */

export const createCompany = createAsyncThunk(
  "company/createCompany",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await postApi("/company", formData);     
      const company = response.data;     
      if (company?._id) {
        localStorage.setItem("companyId", company._id);
      }
      return company;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Company creation failed"
      );
    }
  }
);

/* ==========   GET COMPANY ========= */

export const getCompany = createAsyncThunk(
  "company/getCompany",
  async (companyId, { rejectWithValue }) => {
    try {
      const response = await getApi(`/company/${companyId}`);         
      const company = response.data.company;
      return company;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Company get failed"
      );
    }
  }
);

/* ==========   UPDATE COMPANY ========= */
export const updateCompany = createAsyncThunk(
  "company/updateCompany",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await patchApi(`/company/${formData._id}`, formData);             
      return response.data;      
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Company update failed"
      );
    }
  } 
)

/* ======== INITIAL STATE ===== */
const initialState = {
  companyData: null,
  loading: false,
  error: null
};

/* ===========SLICE======== */
const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    clearCompany: (state) => {
      state.companyData = null;
      localStorage.removeItem("companyId");
    }
  },

  extraReducers: (builder) => {

    /* CREATE COMPANY */

    builder
      .addCase(createCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.companyData = action.payload;
      })

      .addCase(createCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    /* GET COMPANY */

    builder
      .addCase(getCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.companyData = action.payload;
      })

      .addCase(getCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });


       /* UPDate COMPANY */

    builder
      .addCase(updateCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateCompany.fulfilled, (state, action) => {
        state.loading = false;      
        state.companyData = action.payload;
      })

      .addCase(updateCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  }
});

export const { clearCompany } = companySlice.actions;
export default companySlice.reducer;
