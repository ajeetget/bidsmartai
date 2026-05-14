import dynamic from "next/dynamic";

export const sectionConfig = [
  {
    id: "about",
    label: "About Company",
    component: dynamic(() =>
      import("../sections/AboutCompany")
    ),
  },

  {
    id: "director",
    label: "Company Director",
    component: dynamic(() =>
      import("../sections/CompanyDirector")
    ),
  },

  {
    id: "engineers",
    label: "Engineers",
    component: dynamic(() =>
      import("../sections/Engineers")
    ),
  }, 
  {
    id: "equipment",
    label: "Equipment",
    component: dynamic(() =>
      import("../sections/Equipment")
    ),
  },

  {
    id: "experienceCertificate",
    label: "Experience Certificate",
    component: dynamic(() =>
      import("../sections/ExperienceCertificate")
    ),
  },  
  {
    id: "registration",
    label: "Registration",
    component: dynamic(() =>
      import("../sections/Registration")
    ),
  },  
  {
    id: "bid",
    label: "Bid",
    component: dynamic(() =>
      import("../sections/Bid")
    ),
  },  
  {
    id: "audit",
    label: "Audit",
    component: dynamic(() =>
      import("../sections/Audit")
    ),
  },  
  {
    id: "experiencequantity",
    label: "Experience Quantity",
    component: dynamic(() =>
      import("../sections/ExperienceQuantity")
    ),
  },  
  {
    id: "existingcommitment",
    label: "Existing Commitment",
    component: dynamic(() =>
      import("../sections/ExistingCommitment")
    ),
  },    
];
