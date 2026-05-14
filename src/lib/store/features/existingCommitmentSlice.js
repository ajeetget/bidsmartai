import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi, getApi } from "@/lib/api/apiMethods";

export const createExistingCommitment = createAsyncThunk('existingCommitment/createExistingCommitment', async({id, formData}, {rejectWithValue}) => {
    try{
        const response = await postApi(`/existing-commitment/${id}`, formData);
        console.log("existing commitment response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Existing commitment creation failed");
    }
}); 

export const getExistingCommitment = createAsyncThunk('', async(companyId, { rejectWithValue }) => {
    try{
        const response = await getApi(`/existing-commitment/${companyId}`);
        console.log("existing commitment get response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Existing commitment get failed");
    }
});


const initialState = {
    existingCommitmentData: null,
    loading: false,
    error: null
};

const existingCommitmentSlice = createSlice({
    name:"existingCommitment",
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(createExistingCommitment.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(createExistingCommitment.fulfilled, (state, action) => {
            state.loading = false;
            state.existingCommitmentData = action.payload;
        });
        builder.addCase(createExistingCommitment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
        /* GET COMPANY */        
        builder.addCase(getExistingCommitment.pending, (state) => {
            state.loading = true;
            state.error = null;
        });    
        builder.addCase(getExistingCommitment.fulfilled, (state, action) => {
            state.loading = false;
            state.existingCommitmentData = action.payload;
        });    
        builder.addCase(getExistingCommitment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        }); 
    }
});

export default existingCommitmentSlice.reducer;

