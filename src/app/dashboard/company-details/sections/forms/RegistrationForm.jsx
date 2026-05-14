"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const RegistrationForm = ({  mode, loading, error,  defaultData,  onSubmit}) => {
  const initialFormData = { registrationType: "", registrationNumber: "", validUpto: "" };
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
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.profileForm}>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="registrationType">Registration Type</label>
        <input
          type="text"
          name="registrationType"
          id="registrationType"
          value={formData.registrationType}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="registrationNumber">Registration Number</label>
        <input
          type="text"
          name="registrationNumber"
          id="registrationNumber"
          value={formData.registrationNumber}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="validUpto">Valid Upto</label>
        <input
          type="Date"
          name="validUpto"
          id="validUpto"
          value={formData.validUpto}
          onChange={handleChange}
        />
      </div>      

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? <span>Loading...</span>:
        mode === "add"  ? "Add Registration" : "Update Registration"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default RegistrationForm;
