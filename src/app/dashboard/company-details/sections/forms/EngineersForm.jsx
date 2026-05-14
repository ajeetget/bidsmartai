"use client";
import { useState, useEffect } from "react";
import styles from "./companydetailsForm.module.scss";

const AboutCompanyForm = ({ companyId, mode,  loading, error, defaultData,  onSubmit}) => {
  const initialFormData = {companyId: companyId, name: "", fatherName: "", degree: "", stream: "", institute: "", startYear: "", endYear: "", grade: "", experienceYears: "",  designation: "", department: "", address: "", aadhar: "", pan: "", uan: "" };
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

    const payload = {
    companyId: formData.companyId,
    name: formData.name,
    fatherName: formData.fatherName,
    qualification: [
      {
        degree: formData.degree,
        stream: formData.stream,
        institute: formData.institute,
        startYear: Number(formData.startYear),
        endYear: Number(formData.endYear),
        grade: formData.grade
      }
    ],
    experienceYears: Number(formData.experienceYears),
    designation: formData.designation,
    department: formData.department,
    address: formData.address,
    aadhar: formData.aadhar,
    pan: formData.pan,
    uan: formData.uan
  };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.profileForm}>
       <input
          type="hidden"
          name="companyId"
          id="companyId"
          value={formData.companyId}
          onChange={handleChange}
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
        <label htmlFor="fatherName">Father Name</label>
        <input
          type="text"
          name="fatherName"
          id="fatherName"
          value={formData.fatherName}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="degree">Degree</label>
        <input
          type="text"
          name="degree"
          id="degree"
          value={formData.degree}
          onChange={handleChange}
        />
      </div>


      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="stream">Stream</label>
        <input
          type="text"
          name="stream"
          id="stream"
          value={formData.stream}
          onChange={handleChange}
        />
      </div>
      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="institute"> Institute</label>
        <input
          type="text"
          name="institute"
          id="institute"
          value={formData.institute}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="startYear">Start Year</label>
        <input
          type="text"
          name="startYear"
          id="startYear"
          value={formData.startYear}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="endYear">End Year</label>
        <input
          type="text"
          name="endYear"
          id="endYear"
          value={formData.endYear}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="grade">Grade</label>
        <input
          type="text"
          name="grade"
          id="grade"
          value={formData.grade}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="experienceYears">Experience Years</label>
        <input
          type="text"
          name="experienceYears"
          id="experienceYears"
          value={formData.experienceYears}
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
        <label htmlFor="department">Department</label>
        <input
          type="text"
          name="department"
          id="department"
          value={formData.department}
          onChange={handleChange}
        />
      </div>

      <div className={styles.profileForm__inputWrapper}>
        <label htmlFor="address"> Address </label>
        <input
          type="text"
          name="address"
          id="address"
          value={formData.address}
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
        <label htmlFor="uan">UAN</label>
        <input
          type="text"
          name="uan"
          id="uan"
          value={formData.uan}
          onChange={handleChange}
        />
      </div>     

      <button type="submit" className={styles.profileForm__submitbtn} disabled={loading}>
         {loading ? <span>Loading...</span> :
        mode === "add"  ? "Add Engineer" : "Update Engineer"}
      </button>
       {error && <p style={{color:"red"}}>{error}</p>}
    </form>
  );
};

export default AboutCompanyForm;
