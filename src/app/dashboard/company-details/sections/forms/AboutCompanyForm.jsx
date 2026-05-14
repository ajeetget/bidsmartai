"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const AboutCompanyForm = ({  mode, loading, error, defaultData,  onSubmit}) => {
  const initialFormData = {name: "", email: "", registeredAddress: "",  corporateAddress:"", cin:"", gstin:"", pan:"", epf:"", esic:"" };
  const [formData, setFormData] = useState(initialFormData);

  // Fill data when editing
  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
    }
  }, [defaultData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.profileForm}>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="registeredAddress">Registered Address</label>
        <input
          type="text"
          name="registeredAddress"
          id="registeredAddress"
          value={formData.registeredAddress}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="corporateAddress">Corporate Address</label>
        <input
          type="text"
          name="corporateAddress"
          id="corporateAddress"
          value={formData.corporateAddress}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="cin">cin</label>
        <input
          type="text"
          name="cin"
          id="cin"
          value={formData.cin}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="gstin">Gstin</label>
        <input
          type="text"
          name="gstin"
          id="gstin"
          value={formData.gstin}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="pan">Pan</label>
        <input
          type="text"
          name="pan"
          id="pan"
          value={formData.pan}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="epf">Epf</label>
        <input
          type="text"
          name="epf"
          id="epf"
          value={formData.epf}
          onChange={handleChange}
          required
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="esic">Esic</label>
        <input
          type="text"
          name="esic"
          id="esic"
          value={formData.esic}
          onChange={handleChange}
          required
        />
      </div>     
     
      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? 'Loading...' : 
        mode === "add" ? "Add Company Details" : "Update Company Details" }        
      </button>
    </form>
  );
};

export default AboutCompanyForm;
