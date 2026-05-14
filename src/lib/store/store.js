import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "./features/loginSlice";
import signupReducer from "./features/signupSlice";
import companyReducer from "./features/companySlice";
import directorReducer from "./features/directorSlice";
import engineerReducer from "./features/engineerSlice";
import equipmentReducer from "./features/equipmentSlice";
import experinceCertificateReducer from "./features/experienceCertificateSlice";
import registrationReducer from "./features/registrationSlice";
import bidReducer from "./features/bidSlice";
import auditReducer from "./features/auditSlice";
import experienceQuantityReducer from "./features/experienceQuantitySlice";
import existingCommitmentReducer from "./features/existingCommitmentSlice";

export const store = configureStore({
    reducer: {
        login: loginReducer,
        signup: signupReducer,
        company: companyReducer,
        director: directorReducer,
        engineer: engineerReducer,
        equipment: equipmentReducer,
        certificate: experinceCertificateReducer,
        registration: registrationReducer,
        bid: bidReducer,
        audit: auditReducer,
        experienceQuantity: experienceQuantityReducer,
        existingCommitment: existingCommitmentReducer,
    }
});
