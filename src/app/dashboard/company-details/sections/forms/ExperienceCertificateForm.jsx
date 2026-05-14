"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const ExperienceCertificateForm = ({  mode, loading, error,  defaultData,  onSubmit}) => {
  const initialFormData = { projectName: "", clientName: "", projectValue: "" };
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
        <label htmlFor="projectName">Project Name</label>
        <input
          type="text"
          name="projectName"
          id="projectName"
          value={formData.projectName}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="clientName">Client Name</label>
        <input
          type="text"
          name="clientName"
          id="clientName"
          value={formData.clientName}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="projectValue">Project Value</label>
        <input
          type="text"
          name="projectValue"
          id="projectValue"
          value={formData.projectValue}
          onChange={handleChange}
        />
      </div>
      

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? <span>Loading...</span>:
        mode === "add"  ? "Add Certificate" : "Update Certificate"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default ExperienceCertificateForm;
