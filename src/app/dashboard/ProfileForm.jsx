"use client";
import { useState, useEffect } from "react";
import styles from "./profile.module.scss";

const ProfileForm = ({  mode,  defaultData,  onSubmit}) => {

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: ""
    });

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
        <label htmlFor="name">Name</label>
        <input
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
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
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="phone">Phone</label>
        <input
          name="phone"
          id="phone"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className={styles.profileForm__submitbtn}>
        {mode === "add"
          ? "Add Profile"
          : "Update Profile"}
      </button>
    </form>
  );
};

export default ProfileForm;
