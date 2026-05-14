import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {postApi, getApi, patchApi} from "@/lib/api/apiMethods";

export const createDirector = createAsyncThunk('director/createDirector', async ({id, formData}, {rejectWithValue}) => {
    try{
        console.log("id ====", id);
        const response = await postApi(`/company/${formData.companyId}/director/${id}`, formData);
        console.log("director response ====", response);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response?.data?.message || "Director creation failed");
    }
});

export const getDirector = createAsyncThunk(
  "director/getDirector",
  async ({companyId,directorId}, { rejectWithValue }) => {
    try {
      const response = await getApi(`/company/${companyId}/director/${directorId}`); 
      console.log("response GET DIR ====", response);        
      const company = response.data;
      return company;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Company get failed"
      );
    }
  }
);

/* ==========   UPDATE COMPANY ========= */
export const updateDirector = createAsyncThunk(
  "director/updateDirector", async ({id, formData}, { rejectWithValue }) => {
    try {
      const response = await patchApi(`/company/${formData.companyId}/director/${id}`, formData);  
      console.log("director update response ====", response);           
      return response.data;      
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Director update failed"
      );
    }
  } 
)


const initialState = {
    directorData: null,
    loading: false,
    error: null
};

const directorSlice = createSlice({
    name: 'director',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createDirector.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createDirector.fulfilled, (state, action) => {
                state.loading = false;
                console.log("director action ====", action);
                if(state.directorData) {
                    state.directorData.push(action.payload);
                } else {
                    state.directorData = [action.payload];
                }               
            })
            .addCase(createDirector.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        /* GET COMPANY */        
        builder
            .addCase(getDirector.pending, (state) => {
            state.loading = true;
            state.error = null;
            })    
            .addCase(getDirector.fulfilled, (state, action) => {
            state.loading = false;
            console.log("director GET action ====", action);
            state.directorData = action.payload;
            })    
            .addCase(getDirector.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
            });    
    }
});

export default directorSlice.reducer;

