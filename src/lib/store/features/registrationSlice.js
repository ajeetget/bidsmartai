import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postApi } from "@/lib/api/apiMethods";

export const createRegistration = createAsyncThunk(
    "registration/createRegistration",
    async ({id, formData}, { rejectWithValue }) => {
        try {
            console.log('formData', formData);
            const response = await postApi(`/registration/${id}`, formData);
            console.log("registration response ====", response);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Registration creation failed"
            );
        }
    }
);
const initialState = {
    registrationData: null,
    loading: false,
    error: null
};

const registrationSlice = createSlice({
    name: "registration",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createRegistration.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createRegistration.fulfilled, (state, action) => {
                state.loading = false;
                console.log("registration payload", action.payload);
                state.registrationData = action.payload;
            })
            .addCase(createRegistration.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});
export default registrationSlice.reducer;
