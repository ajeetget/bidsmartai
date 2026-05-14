import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi, getApi, putApi } from "@/lib/api/apiMethods";

export const createExperienceQuantity = createAsyncThunk('experienceQuantity/createExperienceQuantity', async({id, formData}, {rejectWithValue}) => {
    try{
        const response = await postApi(`/experience-quantity/${id}`, formData);
        console.log("experience quantity response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Experience quantity creation failed");
    }
});

export const getExperienceQuantity = createAsyncThunk('', async(companyId, { rejectWithValue }) => {
    try{
        const response = await getApi(`/experience-quantity/${companyId}`);
        console.log("experience quantity get response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Experience quantity get failed");
    }
});

const initialState = {
    experienceQuantityData: null,
    loading: false,
    error: null
};

const experienceQuantitySlice = createSlice({
    name:"experienceQuantity",
    initialState,
    reducers:{},
    extraReducers:(builder) => {
        builder
        .addCase(createExperienceQuantity.pending, (state) => {
            state.loading = false;
            state.error = null;
        })
        .addCase(createExperienceQuantity.fulfilled, (state, action) => {
            state.loading = false;
            state.experienceQuantityData = action.payload;
        })
        .addCase(createExperienceQuantity.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })

        /*get experience quantity*/
        .addCase(getExperienceQuantity.pending, (state) => {
            state.loading = false;
            state.error = null;
        })
        .addCase(getExperienceQuantity.fulfilled, (state, action) => {
            state.loading = false;
            state.experienceQuantityData = action.payload;
        })
        .addCase(getExperienceQuantity.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
});

export default experienceQuantitySlice.reducer;
