"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const AuditForm = ({  mode, loading, error,  defaultData,  onSubmit}) => {
  const initialFormData = { financialYear: "", auditorName: "", turnover: "" };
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
        <label htmlFor="financialYear">Financial Year</label>
        <input
          type="text"
          name="financialYear"
          id="financialYear"
          value={formData.financialYear}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="auditorName">Auditor Name</label>
        <input
          type="text"
          name="auditorName"
          id="auditorName"
          value={formData.auditorName}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="turnover">Turnover</label>
        <input
          type="text"
          name="turnover"
          id="turnover"
          value={formData.turnover}
          onChange={handleChange}
        />
      </div>      

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? <span>Loading...</span>:
        mode === "add"  ? "Add Audit" : "Update Audit"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default AuditForm;
