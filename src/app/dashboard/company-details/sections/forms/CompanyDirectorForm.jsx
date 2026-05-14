"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const CompanyDirectorForm = ({  mode, loading, error,  defaultData, companyId, onSubmit}) => {
  const initialFormData = { companyId: companyId, name: "", fatherOrSpouseNameemail: "", dateOfBirth: "", designation: "", address: "", din: "", pan: "", aadhar: "" };
  const [formData, setFormData] = useState(initialFormData);

  // Fill data when editing
    useEffect(() => {
  if (mode === "edit" && defaultData) {
    setFormData({
      ...defaultData,
      dateOfBirth: defaultData.dateOfBirth
        ? new Date(defaultData.dateOfBirth)
            .toISOString()
            .slice(0, 10)
        : ""
    });
  }
}, [defaultData, mode]);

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
       <input
          type="hidden"
          name="companyId"
          id="companyId"
          value={formData.companyId}          
        />
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="fatherOrSpouseName">Father/Spouse Name</label>
        <input
          type="text"
          name="fatherOrSpouseName"
          id="fatherOrSpouseName"
          value={formData.fatherOrSpouseName}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="dateOfBirth">Date Of Birth</label>
        <input
          type="date"
          name="dateOfBirth"
          id="dateOfBirth"
          value={formData.dateOfBirth}
          onChange={handleChange}
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="designation">Designation</label>
        <input
          type="text"
          name="designation"
          id="designation"
          value={formData.designation}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="address">Address</label>
        <input
          type="text"
          name="address"
          id="address"
          value={formData.address}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="din">DIN</label>
        <input
          type="text"
          name="din"
          id="din"
          value={formData.din}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="pan">PAN</label>
        <input
          type="text"
          name="pan"
          id="pan"
          value={formData.pan}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="aadhar">Aadhar</label>
        <input
          type="text"
          name="aadhar"
          id="aadhar"
          value={formData.aadhar}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? <span>Loading...</span>:
        mode === "add"  ? "Add Director" : "Update Director"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default CompanyDirectorForm;
