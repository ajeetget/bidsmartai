import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi, getApi, putApi } from "@/lib/api/apiMethods";

export const createExperinceCertificate = createAsyncThunk('certificte/createExperinceCertificate', async({id, formData}, {rejectWithValue}) => {
    try{
        const response = await postApi(`/experience-certificate/${id}`, formData);
        console.log("certificate response ====", response.data);
        return response.data;
    }catch(error) {
         return rejectWithValue(error.response?.data?.message || "Equipment get failed");
    }

});

const initialState = {
    experienceCertificateData: null,
    loading: false,
    error: null
};

const experinceCertificateSlice = createSlice(
   {
    name:"experinceCertificate",
    initialState,
    reducers:{},
    extraReducers:(builder) => {
        builder
        .addCase(createExperinceCertificate.pending, (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(createExperinceCertificate.fulfilled, (state, action) => {
            state.loading = false;
            state.experienceCertificateData = action.payload;
        })
        .addCase(createExperinceCertificate.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
   }
);

export default experinceCertificateSlice.reducer;
