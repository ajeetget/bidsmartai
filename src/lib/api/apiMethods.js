import axiosInstance from "./axiosInstance";

// GET
export const getApi = async (endpoint) => {      
    const response = await axiosInstance.get(endpoint);
    return response.data; 
};
// POST
export const postApi = async (endpoint, data) => {   
    const response = await axiosInstance.post(endpoint, data);
    return response.data;    
};
// PUT / UPDATE
export const patchApi = async ( endpoint, data) => {   
    const response = await axiosInstance.patch(endpoint, data);
    return response.data;   
};
// DELETE
export const deleteApi = async (endpoint, data) => {  
    const response = await axiosInstance.delete( endpoint, { data} );
    return response.data;       
};
