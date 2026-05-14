import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {postApi, getApi} from "@/lib/api/apiMethods";   

export const createAudit = createAsyncThunk('audit/createAudit', async({id, formData}, {rejectWithValue}) => {
    try{
        const response = await postApi(`/audit/${id}`, formData);
        console.log("audit response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Audit creation failed");
    }       
})

export const getAudit = createAsyncThunk('', async(companyId, { rejectWithValue }) => {
    try{
        const response = await getApi(`/audit/${companyId}`);
        console.log("audit get response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Audit get failed");
    }
}); 

const initialState = {
    auditData: null,
    loading: false,
    error: null
};  

const auditSlice = createSlice({
    name:"audit",
    initialState,
    reducers:{},    
    extraReducers:(builder) => {
        builder.addCase(createAudit.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(createAudit.fulfilled, (state, action) => {
            state.loading = false;
           if(state.auditData){
                state.auditData.push(action.payload);
            }else{
                state.auditData = [action.payload];
            }
        });
        builder.addCase(createAudit.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
        /** Edit */
        builder.addCase(getAudit.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(getAudit.fulfilled, (state, action) => {
            state.loading = false;
            state.auditData = action.payload;
        });
        builder.addCase(getAudit.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }
})

export default auditSlice.reducer;
