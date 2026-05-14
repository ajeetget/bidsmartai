"use client";

import { useState, useEffect } from "react";
import styles from "./profile.module.scss";
import Modal from "@/components/common/Modal";
import ProfileForm from "./ProfileForm";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] =  useState("add");
  const router = useRouter();

   useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { router.push("/login"); }
  }, []);

  const [profileData, setProfileData] = useState({
      name: "Dummy Name", email: "dummy@gmail.com",  phone: "9696969696"
    });

  const openModal = (type) => {
    setMode(type);
    setIsOpen(true);
  };

  const handleSubmit = (data) => {
    console.log(mode, data);
    setProfileData(data);
    setIsOpen(false);
  };

  return (

    <div className={styles.profiledWrapper}>
      <h1>Profile</h1>
      <section className={styles.profiledWrapper__topprofile}>
        {profileData.name}
      </section>

      <section className={styles.profiledWrapper__personalprofile}>
        <div className={styles.profiledWrapper__profileHeading}>
          <h3> Personal Information</h3>

          <div className={styles.profiledWrapper__btnwrapper}>

            <button className={styles.add}
              onClick={() => openModal("add")}>
              Add
            </button>

            <button className={styles.edit}
              onClick={() => openModal("edit")}>
              Edit
            </button>
          </div>
        </div>

        <ul className={styles.profiledWrapper__profilelists}>
          <li className={styles.profiledWrapper__profilelist}>
            <div className={styles.profiledWrapper__profilelist_left}>
              Name
            </div>

            <div className={styles.profiledWrapper__profilelist_right}>
              {profileData.name}
            </div>
          </li>

          <li className={ styles.profiledWrapper__profilelist}>
            <div className={styles.profiledWrapper__profilelist_left}>
              Email
            </div>

            <div className={styles.profiledWrapper__profilelist_right}>
              {profileData.email}
            </div>
          </li>

          <li className={styles.profiledWrapper__profilelist}>
            <div className={styles.profiledWrapper__profilelist_left}>
              Phone
            </div>

            <div className={ styles.profiledWrapper__profilelist_right}>
              {profileData.phone}
            </div>
          </li>
        </ul>
      </section>

      {/* Modal */}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={mode === "add" ? "Add Profile" : "Edit Profile"}>
        <ProfileForm  mode={mode}
          defaultData={ mode === "edit" ? profileData : null}
          onSubmit={handleSubmit} />
      </Modal>
    </div>
  );
}
