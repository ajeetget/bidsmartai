import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi, getApi, putApi } from "@/lib/api/apiMethods";

export const createEquipment = createAsyncThunk('engineer/createEquipment', async({id, formData}, {rejectWithValue}) => {
    try{
        const response = await postApi(`/equipment/${id}`, formData);
        console.log("equipment response ====", response.data);
        return response.data;

    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Equipment creation failed");
    }

});

export const getEquipment = createAsyncThunk('', async(companyId, { rejectWithValue }) => {
    try{
        const response = await getApi(`/equipment/${companyId}`);
        console.log("equipment get response ====", response.data);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Equipment get failed");
    }
});

const initialState = {
    equipmentData: null,
    loading: false,
    error: null
};

const equipmentSlice = createSlice({
    name:"equipment",
    initialState,
    reducers:{},
    extraReducers:(builder) => {
        builder
        .addCase(createEquipment.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(createEquipment.fulfilled, (state, action) => {
            state.loading = false;
            //state.equipmentData = action.payload;
            if (state.equipmentData) {
                state.equipmentData.push(action.payload);
            } else {
                state.equipmentData = [action.payload];
            }  
        })
        .addCase(createEquipment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })

        /* GET COMPANY */
        builder
        .addCase(getEquipment.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getEquipment.fulfilled, (state, action) => {
            state.loading = false;
            state.equipmentData = action.payload;            
        })
        .addCase(getEquipment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }
})

export default equipmentSlice.reducer
