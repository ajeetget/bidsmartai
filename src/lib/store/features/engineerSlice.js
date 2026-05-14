import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi, getApi, patchApi } from "@/lib/api/apiMethods";

export const createEngineer = createAsyncThunk('', async({companyId, formData}, {rejectWithValue}) => {
    try{
        const  response  = await postApi(`/engineer/${companyId}`, formData);
        console.log("engineer response ====", response);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Engineer creation failed");
    }
});

const initialState = {
    engineerData: null,
    loading: false,
    error: null
}
const engineerSlice = createSlice({
    name:'engineer',
    initialState,
    reducers:{},
    extraReducers:(builder) => {
        builder
        .addCase(createEngineer.pending, (state) => {
            state.loading = false;
            state.error = null;
        })
        .addCase(createEngineer.fulfilled, (state, action) => {
            state.loading = false;
            console.log("engineer action ====", action);
            state.engineerData = action.payload;
        })
        .addCase(createEngineer.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })     

    }
});

export default engineerSlice.reducer;
