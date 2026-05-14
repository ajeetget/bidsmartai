import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {postApi} from "@/lib/api/apiMethods";

export const createBid = createAsyncThunk('bid/createBid', async({id, formData}, {rejectWithValue}) => {
    try{
        const response = await postApi(`/bid/${id}`, formData);
        console.log("bid response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Bid creation failed");
    }
});

const initialState = {
    bidData: null,
    loading: false,
    error: null
};

const bidSlice = createSlice({
    name:"bid",
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(createBid.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(createBid.fulfilled, (state, action) => {
            state.loading = false;
            state.bidData = action.payload;
        });
        builder.addCase(createBid.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }
});

export default bidSlice.reducer;
