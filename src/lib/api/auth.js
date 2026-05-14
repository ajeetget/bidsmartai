export const getToken = () => {
    if (typeof window === "undefined") {  return null; }
     const token = localStorage.getItem("token");
    if (!token) { return null; }    
    return token;
    // const loginData = JSON.parse(localStorage.getItem("loginData") );
    // return loginData?.token;
};
