"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const ExperienceQuantityForm = ({  mode, loading, error,  defaultData,  onSubmit}) => {
  const initialFormData = { projectName: "", quantityExecuted: "", unit: "" };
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
        <label htmlFor="quantityExecuted">Quantity Executed</label>
        <input
          type="text"
          name="quantityExecuted"
          id="quantityExecuted"
          value={formData.quantityExecuted}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="unit">Unit</label>
        <input
          type="text"
          name="unit"
          id="unit"
          value={formData.unit}
          onChange={handleChange}
        />
      </div>      

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? <span>Loading...</span>:
        mode === "add"  ? "Add Experience Quantity" : "Update Experience Quantity"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default ExperienceQuantityForm;
