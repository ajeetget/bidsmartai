"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const BidForm = ({  mode, loading, error,  defaultData,  onSubmit}) => {
  const initialFormData = { tenderTitle: "", bidAmount: "", status: "" };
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
        <label htmlFor="tenderTitle">Tender Title</label>
        <input
          type="text"
          name="tenderTitle"
          id="tenderTitle"
          value={formData.tenderTitle}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="bidAmount">Bid Amount</label>
        <input
          type="text"
          name="bidAmount"
          id="bidAmount"
          value={formData.bidAmount}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="status">Status</label>
        <input
          type="text"
          name="status"
          id="status"
          value={formData.status}
          onChange={handleChange}
        />
      </div>      

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
        {loading ? <span>Loading...</span>:
        mode === "add"  ? "Add Bid" : "Update Bid"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default BidForm;
